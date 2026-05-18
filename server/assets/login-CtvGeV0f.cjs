"use strict";
Object.defineProperty(exports, Symbol.toStringTag, { value: "Module" });
const seedForm = require("./seedForm-CqqYiIsK.cjs");
const formErrorAlert = require("./formErrorAlert-C4IUXUcf.cjs");
const flexFormBlock = require("./flexFormBlock-BfriicCb.cjs");
const inputField = require("./inputField-88UGgPFQ.cjs");
const server = require("../server.cjs");
const checkBox = require("./checkBox-XhZyWpx8.cjs");
const generalButton = require("./generalButton-DRUAizm2.cjs");
require("./showError-CkeGKDwd.cjs");
require("node:stream");
require("node:path");
const _sfc_main = {
  components: {
    SeedForm: seedForm.SeedForm,
    FormErrorAlert: formErrorAlert.FormErrorAlert,
    FlexFormBlock: flexFormBlock.FlexFormBlock,
    InputField: inputField.InputField,
    NuxtLink: server.NuxtLink,
    CheckBox: checkBox.CheckBox,
    GeneralButton: generalButton.GeneralButton
  }
};
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  const _component_FormErrorAlert = server.vueExports.resolveComponent("FormErrorAlert");
  const _component_SeedForm = server.vueExports.resolveComponent("SeedForm");
  const _component_FlexFormBlock = server.vueExports.resolveComponent("FlexFormBlock");
  const _component_InputField = server.vueExports.resolveComponent("InputField");
  const _component_NuxtLink = server.vueExports.resolveComponent("NuxtLink");
  const _component_CheckBox = server.vueExports.resolveComponent("CheckBox");
  const _component_GeneralButton = server.vueExports.resolveComponent("GeneralButton");
  _push(`<!--[-->`);
  _push(server.serverRenderer_cjs_prodExports.ssrRenderComponent(_component_FormErrorAlert, null, null, _parent));
  _push(server.serverRenderer_cjs_prodExports.ssrRenderComponent(_component_SeedForm, {
    method: "post",
    captcha: ""
  }, {
    default: server.vueExports.withCtx((_, _push2, _parent2, _scopeId) => {
      if (_push2) {
        _push2(server.serverRenderer_cjs_prodExports.ssrRenderComponent(_component_FlexFormBlock, {
          label: "Email",
          name: "email",
          inputId: "emailInput"
        }, {
          default: server.vueExports.withCtx((_2, _push3, _parent3, _scopeId2) => {
            if (_push3) {
              _push3(server.serverRenderer_cjs_prodExports.ssrRenderComponent(_component_InputField, {
                id: "emailInput",
                name: "email"
              }, null, _parent3, _scopeId2));
            } else {
              return [
                server.vueExports.createVNode(_component_InputField, {
                  id: "emailInput",
                  name: "email"
                })
              ];
            }
          }),
          _: 1
        }, _parent2, _scopeId));
        _push2(server.serverRenderer_cjs_prodExports.ssrRenderComponent(_component_FlexFormBlock, {
          label: "Password",
          name: "password",
          inputId: "passwordInput"
        }, {
          default: server.vueExports.withCtx((_2, _push3, _parent3, _scopeId2) => {
            if (_push3) {
              _push3(server.serverRenderer_cjs_prodExports.ssrRenderComponent(_component_InputField, {
                id: "passwordInput",
                name: "password",
                type: "password"
              }, null, _parent3, _scopeId2));
            } else {
              return [
                server.vueExports.createVNode(_component_InputField, {
                  id: "passwordInput",
                  name: "password",
                  type: "password"
                })
              ];
            }
          }),
          _: 1
        }, _parent2, _scopeId));
        _push2(server.serverRenderer_cjs_prodExports.ssrRenderComponent(_component_FlexFormBlock, { flexStart: "" }, {
          default: server.vueExports.withCtx((_2, _push3, _parent3, _scopeId2) => {
            if (_push3) {
              _push3(server.serverRenderer_cjs_prodExports.ssrRenderComponent(_component_NuxtLink, { to: "/member/recover_password" }, {
                default: server.vueExports.withCtx((_3, _push4, _parent4, _scopeId3) => {
                  if (_push4) {
                    _push4(`비밀번호를 잊으셨나요?`);
                  } else {
                    return [
                      server.vueExports.createTextVNode("비밀번호를 잊으셨나요?")
                    ];
                  }
                }),
                _: 1
              }, _parent3, _scopeId2));
            } else {
              return [
                server.vueExports.createVNode(_component_NuxtLink, { to: "/member/recover_password" }, {
                  default: server.vueExports.withCtx(() => [
                    server.vueExports.createTextVNode("비밀번호를 잊으셨나요?")
                  ]),
                  _: 1
                })
              ];
            }
          }),
          _: 1
        }, _parent2, _scopeId));
        _push2(server.serverRenderer_cjs_prodExports.ssrRenderComponent(_component_FlexFormBlock, {
          buttons: "",
          padding: ""
        }, {
          buttons: server.vueExports.withCtx((_2, _push3, _parent3, _scopeId2) => {
            if (_push3) {
              _push3(server.serverRenderer_cjs_prodExports.ssrRenderComponent(_component_GeneralButton, { href: "/member/signup" }, {
                default: server.vueExports.withCtx((_3, _push4, _parent4, _scopeId3) => {
                  if (_push4) {
                    _push4(`계정 만들기`);
                  } else {
                    return [
                      server.vueExports.createTextVNode("계정 만들기")
                    ];
                  }
                }),
                _: 1
              }, _parent3, _scopeId2));
              _push3(server.serverRenderer_cjs_prodExports.ssrRenderComponent(_component_GeneralButton, {
                type: "submit",
                theme: "primary"
              }, {
                default: server.vueExports.withCtx((_3, _push4, _parent4, _scopeId3) => {
                  if (_push4) {
                    _push4(`로그인`);
                  } else {
                    return [
                      server.vueExports.createTextVNode("로그인")
                    ];
                  }
                }),
                _: 1
              }, _parent3, _scopeId2));
            } else {
              return [
                server.vueExports.createVNode(_component_GeneralButton, { href: "/member/signup" }, {
                  default: server.vueExports.withCtx(() => [
                    server.vueExports.createTextVNode("계정 만들기")
                  ]),
                  _: 1
                }),
                server.vueExports.createVNode(_component_GeneralButton, {
                  type: "submit",
                  theme: "primary"
                }, {
                  default: server.vueExports.withCtx(() => [
                    server.vueExports.createTextVNode("로그인")
                  ]),
                  _: 1
                })
              ];
            }
          }),
          default: server.vueExports.withCtx((_2, _push3, _parent3, _scopeId2) => {
            if (_push3) {
              _push3(server.serverRenderer_cjs_prodExports.ssrRenderComponent(_component_CheckBox, {
                name: "autologin",
                value: "Y"
              }, {
                default: server.vueExports.withCtx((_3, _push4, _parent4, _scopeId3) => {
                  if (_push4) {
                    _push4(`자동 로그인`);
                  } else {
                    return [
                      server.vueExports.createTextVNode("자동 로그인")
                    ];
                  }
                }),
                _: 1
              }, _parent3, _scopeId2));
            } else {
              return [
                server.vueExports.createVNode(_component_CheckBox, {
                  name: "autologin",
                  value: "Y"
                }, {
                  default: server.vueExports.withCtx(() => [
                    server.vueExports.createTextVNode("자동 로그인")
                  ]),
                  _: 1
                })
              ];
            }
          }),
          _: 1
        }, _parent2, _scopeId));
        _push2(`<input type="hidden" name="redirect"${server.serverRenderer_cjs_prodExports.ssrRenderAttr("value", _ctx.$route.query.redirect)} data-v-9eab4e03${_scopeId}>`);
      } else {
        return [
          server.vueExports.createVNode(_component_FlexFormBlock, {
            label: "Email",
            name: "email",
            inputId: "emailInput"
          }, {
            default: server.vueExports.withCtx(() => [
              server.vueExports.createVNode(_component_InputField, {
                id: "emailInput",
                name: "email"
              })
            ]),
            _: 1
          }),
          server.vueExports.createVNode(_component_FlexFormBlock, {
            label: "Password",
            name: "password",
            inputId: "passwordInput"
          }, {
            default: server.vueExports.withCtx(() => [
              server.vueExports.createVNode(_component_InputField, {
                id: "passwordInput",
                name: "password",
                type: "password"
              })
            ]),
            _: 1
          }),
          server.vueExports.createVNode(_component_FlexFormBlock, { flexStart: "" }, {
            default: server.vueExports.withCtx(() => [
              server.vueExports.createVNode(_component_NuxtLink, { to: "/member/recover_password" }, {
                default: server.vueExports.withCtx(() => [
                  server.vueExports.createTextVNode("비밀번호를 잊으셨나요?")
                ]),
                _: 1
              })
            ]),
            _: 1
          }),
          server.vueExports.createVNode(_component_FlexFormBlock, {
            buttons: "",
            padding: ""
          }, {
            buttons: server.vueExports.withCtx(() => [
              server.vueExports.createVNode(_component_GeneralButton, { href: "/member/signup" }, {
                default: server.vueExports.withCtx(() => [
                  server.vueExports.createTextVNode("계정 만들기")
                ]),
                _: 1
              }),
              server.vueExports.createVNode(_component_GeneralButton, {
                type: "submit",
                theme: "primary"
              }, {
                default: server.vueExports.withCtx(() => [
                  server.vueExports.createTextVNode("로그인")
                ]),
                _: 1
              })
            ]),
            default: server.vueExports.withCtx(() => [
              server.vueExports.createVNode(_component_CheckBox, {
                name: "autologin",
                value: "Y"
              }, {
                default: server.vueExports.withCtx(() => [
                  server.vueExports.createTextVNode("자동 로그인")
                ]),
                _: 1
              })
            ]),
            _: 1
          }),
          server.vueExports.createVNode("input", {
            type: "hidden",
            name: "redirect",
            value: _ctx.$route.query.redirect
          }, null, 8, ["value"])
        ];
      }
    }),
    _: 1
  }, _parent));
  _push(`<!--]-->`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = server.vueExports.useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/views/contents/member/login.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const login = /* @__PURE__ */ server._export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender], ["__scopeId", "data-v-9eab4e03"]]);
exports.default = login;
