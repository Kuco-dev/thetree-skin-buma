"use strict";
Object.defineProperty(exports, Symbol.toStringTag, { value: "Module" });
const toAuthenticatorAttachment = require("./toAuthenticatorAttachment-CuNDwn0n.cjs");
const server = require("../server.cjs");
const seedForm = require("./seedForm-CqqYiIsK.cjs");
const seedFormBlock = require("./seedFormBlock-CjTx5H2c.cjs");
const seedFormInput = require("./seedFormInput-D9aT4LPH.cjs");
const seedButton = require("./seedButton-BF8dRxSz.cjs");
const seedLinkButton = require("./seedLinkButton-CTq4Hhjo.cjs");
const formErrorAlert = require("./formErrorAlert-C4IUXUcf.cjs");
require("node:stream");
require("node:path");
require("./showError-CkeGKDwd.cjs");
function identifyRegistrationError({ error, options }) {
  var _a, _b, _c;
  const { publicKey } = options;
  if (!publicKey) {
    throw Error("options was missing required publicKey property");
  }
  if (error.name === "AbortError") {
    if (options.signal instanceof AbortSignal) {
      return new toAuthenticatorAttachment.WebAuthnError({
        message: "Registration ceremony was sent an abort signal",
        code: "ERROR_CEREMONY_ABORTED",
        cause: error
      });
    }
  } else if (error.name === "ConstraintError") {
    if (((_a = publicKey.authenticatorSelection) == null ? void 0 : _a.requireResidentKey) === true) {
      return new toAuthenticatorAttachment.WebAuthnError({
        message: "Discoverable credentials were required but no available authenticator supported it",
        code: "ERROR_AUTHENTICATOR_MISSING_DISCOVERABLE_CREDENTIAL_SUPPORT",
        cause: error
      });
    } else if (
      // @ts-ignore: `mediation` doesn't yet exist on CredentialCreationOptions but it's possible as of Sept 2024
      options.mediation === "conditional" && ((_b = publicKey.authenticatorSelection) == null ? void 0 : _b.userVerification) === "required"
    ) {
      return new toAuthenticatorAttachment.WebAuthnError({
        message: "User verification was required during automatic registration but it could not be performed",
        code: "ERROR_AUTO_REGISTER_USER_VERIFICATION_FAILURE",
        cause: error
      });
    } else if (((_c = publicKey.authenticatorSelection) == null ? void 0 : _c.userVerification) === "required") {
      return new toAuthenticatorAttachment.WebAuthnError({
        message: "User verification was required but no available authenticator supported it",
        code: "ERROR_AUTHENTICATOR_MISSING_USER_VERIFICATION_SUPPORT",
        cause: error
      });
    }
  } else if (error.name === "InvalidStateError") {
    return new toAuthenticatorAttachment.WebAuthnError({
      message: "The authenticator was previously registered",
      code: "ERROR_AUTHENTICATOR_PREVIOUSLY_REGISTERED",
      cause: error
    });
  } else if (error.name === "NotAllowedError") {
    return new toAuthenticatorAttachment.WebAuthnError({
      message: error.message,
      code: "ERROR_PASSTHROUGH_SEE_CAUSE_PROPERTY",
      cause: error
    });
  } else if (error.name === "NotSupportedError") {
    const validPubKeyCredParams = publicKey.pubKeyCredParams.filter((param) => param.type === "public-key");
    if (validPubKeyCredParams.length === 0) {
      return new toAuthenticatorAttachment.WebAuthnError({
        message: 'No entry in pubKeyCredParams was of type "public-key"',
        code: "ERROR_MALFORMED_PUBKEYCREDPARAMS",
        cause: error
      });
    }
    return new toAuthenticatorAttachment.WebAuthnError({
      message: "No available authenticator supported any of the specified pubKeyCredParams algorithms",
      code: "ERROR_AUTHENTICATOR_NO_SUPPORTED_PUBKEYCREDPARAMS_ALG",
      cause: error
    });
  } else if (error.name === "SecurityError") {
    const effectiveDomain = globalThis.location.hostname;
    if (!toAuthenticatorAttachment.isValidDomain(effectiveDomain)) {
      return new toAuthenticatorAttachment.WebAuthnError({
        message: `${globalThis.location.hostname} is an invalid domain`,
        code: "ERROR_INVALID_DOMAIN",
        cause: error
      });
    } else if (publicKey.rp.id !== effectiveDomain) {
      return new toAuthenticatorAttachment.WebAuthnError({
        message: `The RP ID "${publicKey.rp.id}" is invalid for this domain`,
        code: "ERROR_INVALID_RP_ID",
        cause: error
      });
    }
  } else if (error.name === "TypeError") {
    if (publicKey.user.id.byteLength < 1 || publicKey.user.id.byteLength > 64) {
      return new toAuthenticatorAttachment.WebAuthnError({
        message: "User ID was not between 1 and 64 characters",
        code: "ERROR_INVALID_USER_ID_LENGTH",
        cause: error
      });
    }
  } else if (error.name === "UnknownError") {
    return new toAuthenticatorAttachment.WebAuthnError({
      message: "The authenticator was unable to process the specified options, or could not create a new credential",
      code: "ERROR_AUTHENTICATOR_GENERAL_ERROR",
      cause: error
    });
  }
  return error;
}
async function startRegistration(options) {
  var _a;
  if (!options.optionsJSON && options.challenge) {
    console.warn("startRegistration() was not called correctly. It will try to continue with the provided options, but this call should be refactored to use the expected call structure instead. See https://simplewebauthn.dev/docs/packages/browser#typeerror-cannot-read-properties-of-undefined-reading-challenge for more information.");
    options = { optionsJSON: options };
  }
  const { optionsJSON, useAutoRegister = false } = options;
  if (!toAuthenticatorAttachment.browserSupportsWebAuthn()) {
    throw new Error("WebAuthn is not supported in this browser");
  }
  const publicKey = {
    ...optionsJSON,
    challenge: toAuthenticatorAttachment.base64URLStringToBuffer(optionsJSON.challenge),
    user: {
      ...optionsJSON.user,
      id: toAuthenticatorAttachment.base64URLStringToBuffer(optionsJSON.user.id)
    },
    excludeCredentials: (_a = optionsJSON.excludeCredentials) == null ? void 0 : _a.map(toAuthenticatorAttachment.toPublicKeyCredentialDescriptor)
  };
  const createOptions = {};
  if (useAutoRegister) {
    createOptions.mediation = "conditional";
  }
  createOptions.publicKey = publicKey;
  createOptions.signal = toAuthenticatorAttachment.WebAuthnAbortService.createNewAbortSignal();
  let credential;
  try {
    credential = await navigator.credentials.create(createOptions);
  } catch (err) {
    throw identifyRegistrationError({ error: err, options: createOptions });
  }
  if (!credential) {
    throw new Error("Registration was not completed");
  }
  const { id, rawId, response, type } = credential;
  let transports = void 0;
  if (typeof response.getTransports === "function") {
    transports = response.getTransports();
  }
  let responsePublicKeyAlgorithm = void 0;
  if (typeof response.getPublicKeyAlgorithm === "function") {
    try {
      responsePublicKeyAlgorithm = response.getPublicKeyAlgorithm();
    } catch (error) {
      warnOnBrokenImplementation("getPublicKeyAlgorithm()", error);
    }
  }
  let responsePublicKey = void 0;
  if (typeof response.getPublicKey === "function") {
    try {
      const _publicKey = response.getPublicKey();
      if (_publicKey !== null) {
        responsePublicKey = toAuthenticatorAttachment.bufferToBase64URLString(_publicKey);
      }
    } catch (error) {
      warnOnBrokenImplementation("getPublicKey()", error);
    }
  }
  let responseAuthenticatorData;
  if (typeof response.getAuthenticatorData === "function") {
    try {
      responseAuthenticatorData = toAuthenticatorAttachment.bufferToBase64URLString(response.getAuthenticatorData());
    } catch (error) {
      warnOnBrokenImplementation("getAuthenticatorData()", error);
    }
  }
  return {
    id,
    rawId: toAuthenticatorAttachment.bufferToBase64URLString(rawId),
    response: {
      attestationObject: toAuthenticatorAttachment.bufferToBase64URLString(response.attestationObject),
      clientDataJSON: toAuthenticatorAttachment.bufferToBase64URLString(response.clientDataJSON),
      transports,
      publicKeyAlgorithm: responsePublicKeyAlgorithm,
      publicKey: responsePublicKey,
      authenticatorData: responseAuthenticatorData
    },
    type,
    clientExtensionResults: credential.getClientExtensionResults(),
    authenticatorAttachment: toAuthenticatorAttachment.toAuthenticatorAttachment(credential.authenticatorAttachment)
  };
}
function warnOnBrokenImplementation(methodName, cause) {
  console.warn(`The browser extension that intercepted this WebAuthn API call incorrectly implemented ${methodName}. You should report this error to them.
`, cause);
}
const _sfc_main$1 = {
  components: {
    Modal: server.Modal,
    FormErrorAlert: formErrorAlert.FormErrorAlert,
    SeedButton: seedButton.SeedButton,
    SeedForm: seedForm.SeedForm,
    SeedFormBlock: seedFormBlock.SeedFormBlock,
    SeedFormInput: seedFormInput.SeedFormInput
  },
  computed: {
    apiToken() {
      return this.$store.state.viewData.apiToken;
    }
  },
  methods: {
    closed() {
      this.$store.state.viewData.apiToken = null;
    },
    selectAll(e) {
      e.target.setSelectionRange(0, e.target.value.length);
    }
  }
};
function _sfc_ssrRender$1(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  const _component_Modal = server.vueExports.resolveComponent("Modal");
  const _component_SeedForm = server.vueExports.resolveComponent("SeedForm");
  const _component_FormErrorAlert = server.vueExports.resolveComponent("FormErrorAlert");
  const _component_SeedFormBlock = server.vueExports.resolveComponent("SeedFormBlock");
  const _component_SeedFormInput = server.vueExports.resolveComponent("SeedFormInput");
  const _component_SeedButton = server.vueExports.resolveComponent("SeedButton");
  _push(server.serverRenderer_cjs_prodExports.ssrRenderComponent(_component_Modal, server.vueExports.mergeProps({ onClosed: $options.closed }, _attrs), {
    default: server.vueExports.withCtx((props, _push2, _parent2, _scopeId) => {
      if (_push2) {
        _push2(server.serverRenderer_cjs_prodExports.ssrRenderComponent(_component_SeedForm, {
          method: "post",
          action: "/member/generate_api_token"
        }, {
          default: server.vueExports.withCtx((_, _push3, _parent3, _scopeId2) => {
            if (_push3) {
              _push3(`<h4 data-v-970fc35b${_scopeId2}>API Token 발급</h4>`);
              _push3(server.serverRenderer_cjs_prodExports.ssrRenderComponent(_component_FormErrorAlert, null, null, _parent3, _scopeId2));
              if ($options.apiToken) {
                _push3(`<!--[-->`);
                _push3(server.serverRenderer_cjs_prodExports.ssrRenderComponent(_component_SeedFormBlock, { label: "토큰:" }, {
                  default: server.vueExports.withCtx((_2, _push4, _parent4, _scopeId3) => {
                    if (_push4) {
                      _push4(server.serverRenderer_cjs_prodExports.ssrRenderComponent(_component_SeedFormInput, {
                        readonly: "",
                        value: $options.apiToken,
                        onClick: $options.selectAll
                      }, null, _parent4, _scopeId3));
                    } else {
                      return [
                        server.vueExports.createVNode(_component_SeedFormInput, {
                          readonly: "",
                          value: $options.apiToken,
                          onClick: $options.selectAll
                        }, null, 8, ["value", "onClick"])
                      ];
                    }
                  }),
                  _: 2
                }, _parent3, _scopeId2));
                _push3(`<ul data-v-970fc35b${_scopeId2}><li data-v-970fc35b${_scopeId2}>발급된 토큰은 이 창을 닫으면 다시 확인할 수 없습니다.</li><li data-v-970fc35b${_scopeId2}>토큰은 비밀번호와 같이 취급해주세요.</li></ul><!--]-->`);
              } else {
                _push3(server.serverRenderer_cjs_prodExports.ssrRenderComponent(_component_SeedFormBlock, {
                  label: "비밀번호:",
                  name: "password"
                }, {
                  default: server.vueExports.withCtx((_2, _push4, _parent4, _scopeId3) => {
                    if (_push4) {
                      _push4(server.serverRenderer_cjs_prodExports.ssrRenderComponent(_component_SeedFormInput, {
                        type: "password",
                        name: "password"
                      }, null, _parent4, _scopeId3));
                    } else {
                      return [
                        server.vueExports.createVNode(_component_SeedFormInput, {
                          type: "password",
                          name: "password"
                        })
                      ];
                    }
                  }),
                  _: 2
                }, _parent3, _scopeId2));
              }
              _push3(`<div class="modal-button-block" data-v-970fc35b${_scopeId2}>`);
              if (!$options.apiToken) {
                _push3(server.serverRenderer_cjs_prodExports.ssrRenderComponent(_component_SeedButton, {
                  danger: "",
                  large: ""
                }, {
                  default: server.vueExports.withCtx((_2, _push4, _parent4, _scopeId3) => {
                    if (_push4) {
                      _push4(`생성`);
                    } else {
                      return [
                        server.vueExports.createTextVNode("생성")
                      ];
                    }
                  }),
                  _: 2
                }, _parent3, _scopeId2));
              } else {
                _push3(`<!---->`);
              }
              _push3(server.serverRenderer_cjs_prodExports.ssrRenderComponent(_component_SeedButton, {
                type: "button",
                large: "",
                onClick: props.close
              }, null, _parent3, _scopeId2));
              _push3(`</div>`);
            } else {
              return [
                server.vueExports.createVNode("h4", null, "API Token 발급"),
                server.vueExports.createVNode(_component_FormErrorAlert),
                $options.apiToken ? (server.vueExports.openBlock(), server.vueExports.createBlock(server.vueExports.Fragment, { key: 0 }, [
                  server.vueExports.createVNode(_component_SeedFormBlock, { label: "토큰:" }, {
                    default: server.vueExports.withCtx(() => [
                      server.vueExports.createVNode(_component_SeedFormInput, {
                        readonly: "",
                        value: $options.apiToken,
                        onClick: $options.selectAll
                      }, null, 8, ["value", "onClick"])
                    ]),
                    _: 1
                  }),
                  server.vueExports.createVNode("ul", null, [
                    server.vueExports.createVNode("li", null, "발급된 토큰은 이 창을 닫으면 다시 확인할 수 없습니다."),
                    server.vueExports.createVNode("li", null, "토큰은 비밀번호와 같이 취급해주세요.")
                  ])
                ], 64)) : (server.vueExports.openBlock(), server.vueExports.createBlock(_component_SeedFormBlock, {
                  key: 1,
                  label: "비밀번호:",
                  name: "password"
                }, {
                  default: server.vueExports.withCtx(() => [
                    server.vueExports.createVNode(_component_SeedFormInput, {
                      type: "password",
                      name: "password"
                    })
                  ]),
                  _: 1
                })),
                server.vueExports.createVNode("div", { class: "modal-button-block" }, [
                  !$options.apiToken ? (server.vueExports.openBlock(), server.vueExports.createBlock(_component_SeedButton, {
                    key: 0,
                    danger: "",
                    large: ""
                  }, {
                    default: server.vueExports.withCtx(() => [
                      server.vueExports.createTextVNode("생성")
                    ]),
                    _: 1
                  })) : server.vueExports.createCommentVNode("", true),
                  server.vueExports.createVNode(_component_SeedButton, {
                    type: "button",
                    large: "",
                    onClick: props.close,
                    textContent: server.vueExports.toDisplayString($options.apiToken ? "닫기" : "취소")
                  }, null, 8, ["onClick", "textContent"])
                ])
              ];
            }
          }),
          _: 2
        }, _parent2, _scopeId));
      } else {
        return [
          server.vueExports.createVNode(_component_SeedForm, {
            method: "post",
            action: "/member/generate_api_token"
          }, {
            default: server.vueExports.withCtx(() => [
              server.vueExports.createVNode("h4", null, "API Token 발급"),
              server.vueExports.createVNode(_component_FormErrorAlert),
              $options.apiToken ? (server.vueExports.openBlock(), server.vueExports.createBlock(server.vueExports.Fragment, { key: 0 }, [
                server.vueExports.createVNode(_component_SeedFormBlock, { label: "토큰:" }, {
                  default: server.vueExports.withCtx(() => [
                    server.vueExports.createVNode(_component_SeedFormInput, {
                      readonly: "",
                      value: $options.apiToken,
                      onClick: $options.selectAll
                    }, null, 8, ["value", "onClick"])
                  ]),
                  _: 1
                }),
                server.vueExports.createVNode("ul", null, [
                  server.vueExports.createVNode("li", null, "발급된 토큰은 이 창을 닫으면 다시 확인할 수 없습니다."),
                  server.vueExports.createVNode("li", null, "토큰은 비밀번호와 같이 취급해주세요.")
                ])
              ], 64)) : (server.vueExports.openBlock(), server.vueExports.createBlock(_component_SeedFormBlock, {
                key: 1,
                label: "비밀번호:",
                name: "password"
              }, {
                default: server.vueExports.withCtx(() => [
                  server.vueExports.createVNode(_component_SeedFormInput, {
                    type: "password",
                    name: "password"
                  })
                ]),
                _: 1
              })),
              server.vueExports.createVNode("div", { class: "modal-button-block" }, [
                !$options.apiToken ? (server.vueExports.openBlock(), server.vueExports.createBlock(_component_SeedButton, {
                  key: 0,
                  danger: "",
                  large: ""
                }, {
                  default: server.vueExports.withCtx(() => [
                    server.vueExports.createTextVNode("생성")
                  ]),
                  _: 1
                })) : server.vueExports.createCommentVNode("", true),
                server.vueExports.createVNode(_component_SeedButton, {
                  type: "button",
                  large: "",
                  onClick: props.close,
                  textContent: server.vueExports.toDisplayString($options.apiToken ? "닫기" : "취소")
                }, null, 8, ["onClick", "textContent"])
              ])
            ]),
            _: 2
          }, 1024)
        ];
      }
    }),
    _: 1
  }, _parent));
}
const _sfc_setup$1 = _sfc_main$1.setup;
_sfc_main$1.setup = (props, ctx) => {
  const ssrContext = server.vueExports.useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/components/apiTokenModal.vue");
  return _sfc_setup$1 ? _sfc_setup$1(props, ctx) : void 0;
};
const ApiTokenModal = /* @__PURE__ */ server._export_sfc(_sfc_main$1, [["ssrRender", _sfc_ssrRender$1], ["__scopeId", "data-v-970fc35b"]]);
const _sfc_main = {
  mixins: [server.Common],
  components: {
    SeedForm: seedForm.SeedForm,
    SeedFormBlock: seedFormBlock.SeedFormBlock,
    SeedFormInput: seedFormInput.SeedFormInput,
    SeedButton: seedButton.SeedButton,
    SeedLinkButton: seedLinkButton.SeedLinkButton,
    LocalDate: server.LocalDate
  },
  computed: {
    data() {
      return this.$store.state.viewData;
    }
  },
  methods: {
    showTokenModal() {
      this.$vfm.show({ component: ApiTokenModal });
    },
    async addPasskey() {
      const optionsJSON = await this.internalRequest("/member/register_webauthn", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          name: this.$refs.passkeyName.$el.value
        })
      });
      if (!optionsJSON) return;
      let attResp;
      try {
        attResp = await startRegistration({ optionsJSON });
      } catch (e) {
        console.error(e);
        alert(e.toString());
        return;
      }
      await this.internalRequestAndProcess("/member/register_webauthn/challenge", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(attResp)
      });
    },
    async deletePasskey(name) {
      await this.internalRequestAndProcess("/member/delete_webauthn", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          name
        })
      });
    },
    async getDeveloperPerm() {
      const reason = prompt("요청 사유 입력");
      if (!reason) return;
      await this.internalRequestAndProcess("/member/get_developer_perm", {
        method: "POST",
        headers: {
          "Content-Type": "application/x-www-form-urlencoded"
        },
        body: new URLSearchParams({
          reason
        }).toString()
      });
    },
    async removeDeveloperPerm() {
      await this.internalRequestAndProcess("/member/remove_developer_perm", {
        method: "POST"
      });
    }
  }
};
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  const _component_SeedForm = server.vueExports.resolveComponent("SeedForm");
  const _component_SeedFormBlock = server.vueExports.resolveComponent("SeedFormBlock");
  const _component_SeedLinkButton = server.vueExports.resolveComponent("SeedLinkButton");
  const _component_SeedFormInput = server.vueExports.resolveComponent("SeedFormInput");
  const _component_SeedButton = server.vueExports.resolveComponent("SeedButton");
  const _component_LocalDate = server.vueExports.resolveComponent("LocalDate");
  _push(server.serverRenderer_cjs_prodExports.ssrRenderComponent(_component_SeedForm, server.vueExports.mergeProps({ method: "post" }, _attrs), {
    default: server.vueExports.withCtx((_, _push2, _parent2, _scopeId) => {
      if (_push2) {
        _push2(server.serverRenderer_cjs_prodExports.ssrRenderComponent(_component_SeedFormBlock, { label: "사용자 이름" }, {
          default: server.vueExports.withCtx((_2, _push3, _parent3, _scopeId2) => {
            if (_push3) {
              _push3(`<p data-v-49f18064${_scopeId2}>${server.serverRenderer_cjs_prodExports.ssrInterpolate($options.data.user.name)}</p>`);
              _push3(server.serverRenderer_cjs_prodExports.ssrRenderComponent(_component_SeedLinkButton, {
                to: "/member/change_name",
                info: ""
              }, {
                default: server.vueExports.withCtx((_3, _push4, _parent4, _scopeId3) => {
                  if (_push4) {
                    _push4(`이름 변경`);
                  } else {
                    return [
                      server.vueExports.createTextVNode("이름 변경")
                    ];
                  }
                }),
                _: 1
              }, _parent3, _scopeId2));
            } else {
              return [
                server.vueExports.createVNode("p", null, server.vueExports.toDisplayString($options.data.user.name), 1),
                server.vueExports.createVNode(_component_SeedLinkButton, {
                  to: "/member/change_name",
                  info: ""
                }, {
                  default: server.vueExports.withCtx(() => [
                    server.vueExports.createTextVNode("이름 변경")
                  ]),
                  _: 1
                })
              ];
            }
          }),
          _: 1
        }, _parent2, _scopeId));
        _push2(server.serverRenderer_cjs_prodExports.ssrRenderComponent(_component_SeedFormBlock, { label: "이메일" }, {
          default: server.vueExports.withCtx((_2, _push3, _parent3, _scopeId2) => {
            if (_push3) {
              _push3(`<p data-v-49f18064${_scopeId2}>${server.serverRenderer_cjs_prodExports.ssrInterpolate($options.data.user.email)} `);
              _push3(server.serverRenderer_cjs_prodExports.ssrRenderComponent(_component_SeedLinkButton, {
                to: "/member/change_email",
                info: ""
              }, {
                default: server.vueExports.withCtx((_3, _push4, _parent4, _scopeId3) => {
                  if (_push4) {
                    _push4(`이메일 변경`);
                  } else {
                    return [
                      server.vueExports.createTextVNode("이메일 변경")
                    ];
                  }
                }),
                _: 1
              }, _parent3, _scopeId2));
              _push3(`</p>`);
            } else {
              return [
                server.vueExports.createVNode("p", null, [
                  server.vueExports.createTextVNode(server.vueExports.toDisplayString($options.data.user.email) + " ", 1),
                  server.vueExports.createVNode(_component_SeedLinkButton, {
                    to: "/member/change_email",
                    info: ""
                  }, {
                    default: server.vueExports.withCtx(() => [
                      server.vueExports.createTextVNode("이메일 변경")
                    ]),
                    _: 1
                  })
                ])
              ];
            }
          }),
          _: 1
        }, _parent2, _scopeId));
        _push2(server.serverRenderer_cjs_prodExports.ssrRenderComponent(_component_SeedFormBlock, { label: "권한" }, {
          default: server.vueExports.withCtx((_2, _push3, _parent3, _scopeId2) => {
            if (_push3) {
              _push3(`<p data-v-49f18064${_scopeId2}>${server.serverRenderer_cjs_prodExports.ssrInterpolate($options.data.permissions.join(", "))}</p>`);
            } else {
              return [
                server.vueExports.createVNode("p", null, server.vueExports.toDisplayString($options.data.permissions.join(", ")), 1)
              ];
            }
          }),
          _: 1
        }, _parent2, _scopeId));
        _push2(server.serverRenderer_cjs_prodExports.ssrRenderComponent(_component_SeedFormBlock, { label: "비밀번호" }, {
          default: server.vueExports.withCtx((_2, _push3, _parent3, _scopeId2) => {
            if (_push3) {
              _push3(server.serverRenderer_cjs_prodExports.ssrRenderComponent(_component_SeedLinkButton, {
                to: "/member/change_password",
                info: ""
              }, {
                default: server.vueExports.withCtx((_3, _push4, _parent4, _scopeId3) => {
                  if (_push4) {
                    _push4(`비밀번호 변경`);
                  } else {
                    return [
                      server.vueExports.createTextVNode("비밀번호 변경")
                    ];
                  }
                }),
                _: 1
              }, _parent3, _scopeId2));
            } else {
              return [
                server.vueExports.createVNode(_component_SeedLinkButton, {
                  to: "/member/change_password",
                  info: ""
                }, {
                  default: server.vueExports.withCtx(() => [
                    server.vueExports.createTextVNode("비밀번호 변경")
                  ]),
                  _: 1
                })
              ];
            }
          }),
          _: 1
        }, _parent2, _scopeId));
        _push2(server.serverRenderer_cjs_prodExports.ssrRenderComponent(_component_SeedFormBlock, {
          label: "스킨",
          for: "skinInput",
          name: "skin"
        }, {
          default: server.vueExports.withCtx((_2, _push3, _parent3, _scopeId2) => {
            if (_push3) {
              _push3(server.serverRenderer_cjs_prodExports.ssrRenderComponent(_component_SeedFormInput, {
                tag: "select",
                id: "skinInput",
                name: "skin",
                modelValue: $options.data.user.skin,
                "onUpdate:modelValue": ($event) => $options.data.user.skin = $event
              }, {
                default: server.vueExports.withCtx((_3, _push4, _parent4, _scopeId3) => {
                  if (_push4) {
                    _push4(`<option value="default" data-v-49f18064${_scopeId3}>기본 스킨</option><!--[-->`);
                    server.serverRenderer_cjs_prodExports.ssrRenderList($options.data.skins, (skin) => {
                      _push4(`<option data-v-49f18064${_scopeId3}>${server.serverRenderer_cjs_prodExports.ssrInterpolate(skin)}</option>`);
                    });
                    _push4(`<!--]-->`);
                  } else {
                    return [
                      server.vueExports.createVNode("option", { value: "default" }, "기본 스킨"),
                      (server.vueExports.openBlock(true), server.vueExports.createBlock(server.vueExports.Fragment, null, server.vueExports.renderList($options.data.skins, (skin) => {
                        return server.vueExports.openBlock(), server.vueExports.createBlock("option", null, server.vueExports.toDisplayString(skin), 1);
                      }), 256))
                    ];
                  }
                }),
                _: 1
              }, _parent3, _scopeId2));
            } else {
              return [
                server.vueExports.createVNode(_component_SeedFormInput, {
                  tag: "select",
                  id: "skinInput",
                  name: "skin",
                  modelValue: $options.data.user.skin,
                  "onUpdate:modelValue": ($event) => $options.data.user.skin = $event
                }, {
                  default: server.vueExports.withCtx(() => [
                    server.vueExports.createVNode("option", { value: "default" }, "기본 스킨"),
                    (server.vueExports.openBlock(true), server.vueExports.createBlock(server.vueExports.Fragment, null, server.vueExports.renderList($options.data.skins, (skin) => {
                      return server.vueExports.openBlock(), server.vueExports.createBlock("option", null, server.vueExports.toDisplayString(skin), 1);
                    }), 256))
                  ]),
                  _: 1
                }, 8, ["modelValue", "onUpdate:modelValue"])
              ];
            }
          }),
          _: 1
        }, _parent2, _scopeId));
        _push2(server.serverRenderer_cjs_prodExports.ssrRenderComponent(_component_SeedFormBlock, { label: "이중인증" }, {
          default: server.vueExports.withCtx((_2, _push3, _parent3, _scopeId2) => {
            if (_push3) {
              if ($options.data.hasTotp) {
                _push3(`<!--[-->`);
                _push3(server.serverRenderer_cjs_prodExports.ssrRenderComponent(_component_SeedLinkButton, {
                  to: "/member/deactivate_otp",
                  danger: ""
                }, {
                  default: server.vueExports.withCtx((_3, _push4, _parent4, _scopeId3) => {
                    if (_push4) {
                      _push4(`TOTP 비활성화`);
                    } else {
                      return [
                        server.vueExports.createTextVNode("TOTP 비활성화")
                      ];
                    }
                  }),
                  _: 1
                }, _parent3, _scopeId2));
                _push3(`<div class="new-passkey-block" data-v-49f18064${_scopeId2}>`);
                _push3(server.serverRenderer_cjs_prodExports.ssrRenderComponent(_component_SeedFormInput, {
                  ref: "passkeyName",
                  type: "text",
                  placeholder: "Passkey Name"
                }, null, _parent3, _scopeId2));
                _push3(server.serverRenderer_cjs_prodExports.ssrRenderComponent(_component_SeedButton, {
                  type: "button",
                  submit: "",
                  onClick: $options.addPasskey
                }, {
                  default: server.vueExports.withCtx((_3, _push4, _parent4, _scopeId3) => {
                    if (_push4) {
                      _push4(`Passkey 추가`);
                    } else {
                      return [
                        server.vueExports.createTextVNode("Passkey 추가")
                      ];
                    }
                  }),
                  _: 1
                }, _parent3, _scopeId2));
                _push3(`</div><table data-v-49f18064${_scopeId2}><thead data-v-49f18064${_scopeId2}><tr data-v-49f18064${_scopeId2}><th data-v-49f18064${_scopeId2}>이름</th><th data-v-49f18064${_scopeId2}>등록일</th><th data-v-49f18064${_scopeId2}>마지막 사용</th><th data-v-49f18064${_scopeId2}></th></tr></thead><tbody data-v-49f18064${_scopeId2}>`);
                if ($options.data.passkeys.length) {
                  _push3(`<!--[-->`);
                  server.serverRenderer_cjs_prodExports.ssrRenderList($options.data.passkeys, (passkey) => {
                    _push3(`<tr data-v-49f18064${_scopeId2}><td data-v-49f18064${_scopeId2}>${server.serverRenderer_cjs_prodExports.ssrInterpolate(passkey.name)}</td><td data-v-49f18064${_scopeId2}>`);
                    _push3(server.serverRenderer_cjs_prodExports.ssrRenderComponent(_component_LocalDate, {
                      date: passkey.createdAt
                    }, null, _parent3, _scopeId2));
                    _push3(`</td><td data-v-49f18064${_scopeId2}>`);
                    if (passkey.lastUsedAt) {
                      _push3(server.serverRenderer_cjs_prodExports.ssrRenderComponent(_component_LocalDate, {
                        date: passkey.lastUsedAt
                      }, null, _parent3, _scopeId2));
                    } else {
                      _push3(`<!--[-->Not used<!--]-->`);
                    }
                    _push3(`</td><td data-v-49f18064${_scopeId2}>`);
                    _push3(server.serverRenderer_cjs_prodExports.ssrRenderComponent(_component_SeedButton, {
                      type: "button",
                      danger: "",
                      onClick: ($event) => $options.deletePasskey(passkey.name)
                    }, {
                      default: server.vueExports.withCtx((_3, _push4, _parent4, _scopeId3) => {
                        if (_push4) {
                          _push4(`삭제`);
                        } else {
                          return [
                            server.vueExports.createTextVNode("삭제")
                          ];
                        }
                      }),
                      _: 2
                    }, _parent3, _scopeId2));
                    _push3(`</td></tr>`);
                  });
                  _push3(`<!--]-->`);
                } else {
                  _push3(`<tr data-v-49f18064${_scopeId2}><td colspan="4" data-v-49f18064${_scopeId2}>등록된 Passkey가 없습니다.</td></tr>`);
                }
                _push3(`</tbody></table><!--]-->`);
              } else {
                _push3(server.serverRenderer_cjs_prodExports.ssrRenderComponent(_component_SeedLinkButton, {
                  to: "/member/activate_otp",
                  info: ""
                }, {
                  default: server.vueExports.withCtx((_3, _push4, _parent4, _scopeId3) => {
                    if (_push4) {
                      _push4(`TOTP 활성화`);
                    } else {
                      return [
                        server.vueExports.createTextVNode("TOTP 활성화")
                      ];
                    }
                  }),
                  _: 1
                }, _parent3, _scopeId2));
              }
            } else {
              return [
                $options.data.hasTotp ? (server.vueExports.openBlock(), server.vueExports.createBlock(server.vueExports.Fragment, { key: 0 }, [
                  server.vueExports.createVNode(_component_SeedLinkButton, {
                    to: "/member/deactivate_otp",
                    danger: ""
                  }, {
                    default: server.vueExports.withCtx(() => [
                      server.vueExports.createTextVNode("TOTP 비활성화")
                    ]),
                    _: 1
                  }),
                  server.vueExports.createVNode("div", { class: "new-passkey-block" }, [
                    server.vueExports.createVNode(_component_SeedFormInput, {
                      ref: "passkeyName",
                      type: "text",
                      placeholder: "Passkey Name"
                    }, null, 512),
                    server.vueExports.createVNode(_component_SeedButton, {
                      type: "button",
                      submit: "",
                      onClick: $options.addPasskey
                    }, {
                      default: server.vueExports.withCtx(() => [
                        server.vueExports.createTextVNode("Passkey 추가")
                      ]),
                      _: 1
                    }, 8, ["onClick"])
                  ]),
                  server.vueExports.createVNode("table", null, [
                    server.vueExports.createVNode("thead", null, [
                      server.vueExports.createVNode("tr", null, [
                        server.vueExports.createVNode("th", null, "이름"),
                        server.vueExports.createVNode("th", null, "등록일"),
                        server.vueExports.createVNode("th", null, "마지막 사용"),
                        server.vueExports.createVNode("th")
                      ])
                    ]),
                    server.vueExports.createVNode("tbody", null, [
                      $options.data.passkeys.length ? (server.vueExports.openBlock(true), server.vueExports.createBlock(server.vueExports.Fragment, { key: 0 }, server.vueExports.renderList($options.data.passkeys, (passkey) => {
                        return server.vueExports.openBlock(), server.vueExports.createBlock("tr", null, [
                          server.vueExports.createVNode("td", null, server.vueExports.toDisplayString(passkey.name), 1),
                          server.vueExports.createVNode("td", null, [
                            server.vueExports.createVNode(_component_LocalDate, {
                              date: passkey.createdAt
                            }, null, 8, ["date"])
                          ]),
                          server.vueExports.createVNode("td", null, [
                            passkey.lastUsedAt ? (server.vueExports.openBlock(), server.vueExports.createBlock(_component_LocalDate, {
                              key: 0,
                              date: passkey.lastUsedAt
                            }, null, 8, ["date"])) : (server.vueExports.openBlock(), server.vueExports.createBlock(server.vueExports.Fragment, { key: 1 }, [
                              server.vueExports.createTextVNode("Not used")
                            ], 64))
                          ]),
                          server.vueExports.createVNode("td", null, [
                            server.vueExports.createVNode(_component_SeedButton, {
                              type: "button",
                              danger: "",
                              onClick: ($event) => $options.deletePasskey(passkey.name)
                            }, {
                              default: server.vueExports.withCtx(() => [
                                server.vueExports.createTextVNode("삭제")
                              ]),
                              _: 2
                            }, 1032, ["onClick"])
                          ])
                        ]);
                      }), 256)) : (server.vueExports.openBlock(), server.vueExports.createBlock("tr", { key: 1 }, [
                        server.vueExports.createVNode("td", { colspan: "4" }, "등록된 Passkey가 없습니다.")
                      ]))
                    ])
                  ])
                ], 64)) : (server.vueExports.openBlock(), server.vueExports.createBlock(_component_SeedLinkButton, {
                  key: 1,
                  to: "/member/activate_otp",
                  info: ""
                }, {
                  default: server.vueExports.withCtx(() => [
                    server.vueExports.createTextVNode("TOTP 활성화")
                  ]),
                  _: 1
                }))
              ];
            }
          }),
          _: 1
        }, _parent2, _scopeId));
        _push2(server.serverRenderer_cjs_prodExports.ssrRenderComponent(_component_SeedFormBlock, { label: "API Token" }, {
          default: server.vueExports.withCtx((_2, _push3, _parent3, _scopeId2) => {
            if (_push3) {
              _push3(server.serverRenderer_cjs_prodExports.ssrRenderComponent(_component_SeedButton, {
                type: "button",
                danger: "",
                onClick: $options.showTokenModal
              }, {
                default: server.vueExports.withCtx((_3, _push4, _parent4, _scopeId3) => {
                  if (_push4) {
                    _push4(`발급`);
                  } else {
                    return [
                      server.vueExports.createTextVNode("발급")
                    ];
                  }
                }),
                _: 1
              }, _parent3, _scopeId2));
            } else {
              return [
                server.vueExports.createVNode(_component_SeedButton, {
                  type: "button",
                  danger: "",
                  onClick: $options.showTokenModal
                }, {
                  default: server.vueExports.withCtx(() => [
                    server.vueExports.createTextVNode("발급")
                  ]),
                  _: 1
                }, 8, ["onClick"])
              ];
            }
          }),
          _: 1
        }, _parent2, _scopeId));
        if ($options.data.permissions.includes("engine_developer")) {
          _push2(server.serverRenderer_cjs_prodExports.ssrRenderComponent(_component_SeedFormBlock, { label: "엔진 개발자" }, {
            default: server.vueExports.withCtx((_2, _push3, _parent3, _scopeId2) => {
              if (_push3) {
                if ($options.data.permissions.includes("developer")) {
                  _push3(server.serverRenderer_cjs_prodExports.ssrRenderComponent(_component_SeedButton, {
                    type: "button",
                    danger: "",
                    onClick: $options.removeDeveloperPerm
                  }, {
                    default: server.vueExports.withCtx((_3, _push4, _parent4, _scopeId3) => {
                      if (_push4) {
                        _push4(`개발자 권한 제거`);
                      } else {
                        return [
                          server.vueExports.createTextVNode("개발자 권한 제거")
                        ];
                      }
                    }),
                    _: 1
                  }, _parent3, _scopeId2));
                } else {
                  _push3(server.serverRenderer_cjs_prodExports.ssrRenderComponent(_component_SeedButton, {
                    type: "button",
                    submit: "",
                    onClick: $options.getDeveloperPerm
                  }, {
                    default: server.vueExports.withCtx((_3, _push4, _parent4, _scopeId3) => {
                      if (_push4) {
                        _push4(`개발자 권한 받기`);
                      } else {
                        return [
                          server.vueExports.createTextVNode("개발자 권한 받기")
                        ];
                      }
                    }),
                    _: 1
                  }, _parent3, _scopeId2));
                }
              } else {
                return [
                  $options.data.permissions.includes("developer") ? (server.vueExports.openBlock(), server.vueExports.createBlock(_component_SeedButton, {
                    key: 0,
                    type: "button",
                    danger: "",
                    onClick: $options.removeDeveloperPerm
                  }, {
                    default: server.vueExports.withCtx(() => [
                      server.vueExports.createTextVNode("개발자 권한 제거")
                    ]),
                    _: 1
                  }, 8, ["onClick"])) : (server.vueExports.openBlock(), server.vueExports.createBlock(_component_SeedButton, {
                    key: 1,
                    type: "button",
                    submit: "",
                    onClick: $options.getDeveloperPerm
                  }, {
                    default: server.vueExports.withCtx(() => [
                      server.vueExports.createTextVNode("개발자 권한 받기")
                    ]),
                    _: 1
                  }, 8, ["onClick"]))
                ];
              }
            }),
            _: 1
          }, _parent2, _scopeId));
        } else {
          _push2(`<!---->`);
        }
        _push2(`<div class="button-block" data-v-49f18064${_scopeId}>`);
        if ($options.data.canWithdraw) {
          _push2(server.serverRenderer_cjs_prodExports.ssrRenderComponent(_component_SeedLinkButton, {
            to: "/member/withdraw",
            danger: ""
          }, {
            default: server.vueExports.withCtx((_2, _push3, _parent3, _scopeId2) => {
              if (_push3) {
                _push3(`계정 삭제`);
              } else {
                return [
                  server.vueExports.createTextVNode("계정 삭제")
                ];
              }
            }),
            _: 1
          }, _parent2, _scopeId));
        } else {
          _push2(`<!---->`);
        }
        _push2(server.serverRenderer_cjs_prodExports.ssrRenderComponent(_component_SeedButton, { submit: "" }, {
          default: server.vueExports.withCtx((_2, _push3, _parent3, _scopeId2) => {
            if (_push3) {
              _push3(`변경`);
            } else {
              return [
                server.vueExports.createTextVNode("변경")
              ];
            }
          }),
          _: 1
        }, _parent2, _scopeId));
        _push2(`</div>`);
      } else {
        return [
          server.vueExports.createVNode(_component_SeedFormBlock, { label: "사용자 이름" }, {
            default: server.vueExports.withCtx(() => [
              server.vueExports.createVNode("p", null, server.vueExports.toDisplayString($options.data.user.name), 1),
              server.vueExports.createVNode(_component_SeedLinkButton, {
                to: "/member/change_name",
                info: ""
              }, {
                default: server.vueExports.withCtx(() => [
                  server.vueExports.createTextVNode("이름 변경")
                ]),
                _: 1
              })
            ]),
            _: 1
          }),
          server.vueExports.createVNode(_component_SeedFormBlock, { label: "이메일" }, {
            default: server.vueExports.withCtx(() => [
              server.vueExports.createVNode("p", null, [
                server.vueExports.createTextVNode(server.vueExports.toDisplayString($options.data.user.email) + " ", 1),
                server.vueExports.createVNode(_component_SeedLinkButton, {
                  to: "/member/change_email",
                  info: ""
                }, {
                  default: server.vueExports.withCtx(() => [
                    server.vueExports.createTextVNode("이메일 변경")
                  ]),
                  _: 1
                })
              ])
            ]),
            _: 1
          }),
          server.vueExports.createVNode(_component_SeedFormBlock, { label: "권한" }, {
            default: server.vueExports.withCtx(() => [
              server.vueExports.createVNode("p", null, server.vueExports.toDisplayString($options.data.permissions.join(", ")), 1)
            ]),
            _: 1
          }),
          server.vueExports.createVNode(_component_SeedFormBlock, { label: "비밀번호" }, {
            default: server.vueExports.withCtx(() => [
              server.vueExports.createVNode(_component_SeedLinkButton, {
                to: "/member/change_password",
                info: ""
              }, {
                default: server.vueExports.withCtx(() => [
                  server.vueExports.createTextVNode("비밀번호 변경")
                ]),
                _: 1
              })
            ]),
            _: 1
          }),
          server.vueExports.createVNode(_component_SeedFormBlock, {
            label: "스킨",
            for: "skinInput",
            name: "skin"
          }, {
            default: server.vueExports.withCtx(() => [
              server.vueExports.createVNode(_component_SeedFormInput, {
                tag: "select",
                id: "skinInput",
                name: "skin",
                modelValue: $options.data.user.skin,
                "onUpdate:modelValue": ($event) => $options.data.user.skin = $event
              }, {
                default: server.vueExports.withCtx(() => [
                  server.vueExports.createVNode("option", { value: "default" }, "기본 스킨"),
                  (server.vueExports.openBlock(true), server.vueExports.createBlock(server.vueExports.Fragment, null, server.vueExports.renderList($options.data.skins, (skin) => {
                    return server.vueExports.openBlock(), server.vueExports.createBlock("option", null, server.vueExports.toDisplayString(skin), 1);
                  }), 256))
                ]),
                _: 1
              }, 8, ["modelValue", "onUpdate:modelValue"])
            ]),
            _: 1
          }),
          server.vueExports.createVNode(_component_SeedFormBlock, { label: "이중인증" }, {
            default: server.vueExports.withCtx(() => [
              $options.data.hasTotp ? (server.vueExports.openBlock(), server.vueExports.createBlock(server.vueExports.Fragment, { key: 0 }, [
                server.vueExports.createVNode(_component_SeedLinkButton, {
                  to: "/member/deactivate_otp",
                  danger: ""
                }, {
                  default: server.vueExports.withCtx(() => [
                    server.vueExports.createTextVNode("TOTP 비활성화")
                  ]),
                  _: 1
                }),
                server.vueExports.createVNode("div", { class: "new-passkey-block" }, [
                  server.vueExports.createVNode(_component_SeedFormInput, {
                    ref: "passkeyName",
                    type: "text",
                    placeholder: "Passkey Name"
                  }, null, 512),
                  server.vueExports.createVNode(_component_SeedButton, {
                    type: "button",
                    submit: "",
                    onClick: $options.addPasskey
                  }, {
                    default: server.vueExports.withCtx(() => [
                      server.vueExports.createTextVNode("Passkey 추가")
                    ]),
                    _: 1
                  }, 8, ["onClick"])
                ]),
                server.vueExports.createVNode("table", null, [
                  server.vueExports.createVNode("thead", null, [
                    server.vueExports.createVNode("tr", null, [
                      server.vueExports.createVNode("th", null, "이름"),
                      server.vueExports.createVNode("th", null, "등록일"),
                      server.vueExports.createVNode("th", null, "마지막 사용"),
                      server.vueExports.createVNode("th")
                    ])
                  ]),
                  server.vueExports.createVNode("tbody", null, [
                    $options.data.passkeys.length ? (server.vueExports.openBlock(true), server.vueExports.createBlock(server.vueExports.Fragment, { key: 0 }, server.vueExports.renderList($options.data.passkeys, (passkey) => {
                      return server.vueExports.openBlock(), server.vueExports.createBlock("tr", null, [
                        server.vueExports.createVNode("td", null, server.vueExports.toDisplayString(passkey.name), 1),
                        server.vueExports.createVNode("td", null, [
                          server.vueExports.createVNode(_component_LocalDate, {
                            date: passkey.createdAt
                          }, null, 8, ["date"])
                        ]),
                        server.vueExports.createVNode("td", null, [
                          passkey.lastUsedAt ? (server.vueExports.openBlock(), server.vueExports.createBlock(_component_LocalDate, {
                            key: 0,
                            date: passkey.lastUsedAt
                          }, null, 8, ["date"])) : (server.vueExports.openBlock(), server.vueExports.createBlock(server.vueExports.Fragment, { key: 1 }, [
                            server.vueExports.createTextVNode("Not used")
                          ], 64))
                        ]),
                        server.vueExports.createVNode("td", null, [
                          server.vueExports.createVNode(_component_SeedButton, {
                            type: "button",
                            danger: "",
                            onClick: ($event) => $options.deletePasskey(passkey.name)
                          }, {
                            default: server.vueExports.withCtx(() => [
                              server.vueExports.createTextVNode("삭제")
                            ]),
                            _: 2
                          }, 1032, ["onClick"])
                        ])
                      ]);
                    }), 256)) : (server.vueExports.openBlock(), server.vueExports.createBlock("tr", { key: 1 }, [
                      server.vueExports.createVNode("td", { colspan: "4" }, "등록된 Passkey가 없습니다.")
                    ]))
                  ])
                ])
              ], 64)) : (server.vueExports.openBlock(), server.vueExports.createBlock(_component_SeedLinkButton, {
                key: 1,
                to: "/member/activate_otp",
                info: ""
              }, {
                default: server.vueExports.withCtx(() => [
                  server.vueExports.createTextVNode("TOTP 활성화")
                ]),
                _: 1
              }))
            ]),
            _: 1
          }),
          server.vueExports.createVNode(_component_SeedFormBlock, { label: "API Token" }, {
            default: server.vueExports.withCtx(() => [
              server.vueExports.createVNode(_component_SeedButton, {
                type: "button",
                danger: "",
                onClick: $options.showTokenModal
              }, {
                default: server.vueExports.withCtx(() => [
                  server.vueExports.createTextVNode("발급")
                ]),
                _: 1
              }, 8, ["onClick"])
            ]),
            _: 1
          }),
          $options.data.permissions.includes("engine_developer") ? (server.vueExports.openBlock(), server.vueExports.createBlock(_component_SeedFormBlock, {
            key: 0,
            label: "엔진 개발자"
          }, {
            default: server.vueExports.withCtx(() => [
              $options.data.permissions.includes("developer") ? (server.vueExports.openBlock(), server.vueExports.createBlock(_component_SeedButton, {
                key: 0,
                type: "button",
                danger: "",
                onClick: $options.removeDeveloperPerm
              }, {
                default: server.vueExports.withCtx(() => [
                  server.vueExports.createTextVNode("개발자 권한 제거")
                ]),
                _: 1
              }, 8, ["onClick"])) : (server.vueExports.openBlock(), server.vueExports.createBlock(_component_SeedButton, {
                key: 1,
                type: "button",
                submit: "",
                onClick: $options.getDeveloperPerm
              }, {
                default: server.vueExports.withCtx(() => [
                  server.vueExports.createTextVNode("개발자 권한 받기")
                ]),
                _: 1
              }, 8, ["onClick"]))
            ]),
            _: 1
          })) : server.vueExports.createCommentVNode("", true),
          server.vueExports.createVNode("div", { class: "button-block" }, [
            $options.data.canWithdraw ? (server.vueExports.openBlock(), server.vueExports.createBlock(_component_SeedLinkButton, {
              key: 0,
              to: "/member/withdraw",
              danger: ""
            }, {
              default: server.vueExports.withCtx(() => [
                server.vueExports.createTextVNode("계정 삭제")
              ]),
              _: 1
            })) : server.vueExports.createCommentVNode("", true),
            server.vueExports.createVNode(_component_SeedButton, { submit: "" }, {
              default: server.vueExports.withCtx(() => [
                server.vueExports.createTextVNode("변경")
              ]),
              _: 1
            })
          ])
        ];
      }
    }),
    _: 1
  }, _parent));
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = server.vueExports.useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/views/contents/member/mypage.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const mypage = /* @__PURE__ */ server._export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender], ["__scopeId", "data-v-49f18064"]]);
exports.default = mypage;
