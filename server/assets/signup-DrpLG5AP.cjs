"use strict";
Object.defineProperty(exports, Symbol.toStringTag, { value: "Module" });
const seedForm = require("./seedForm-CqqYiIsK.cjs");
const formErrorAlert = require("./formErrorAlert-C4IUXUcf.cjs");
const inputField = require("./inputField-88UGgPFQ.cjs");
const generalButton = require("./generalButton-DRUAizm2.cjs");
const flexFormBlock = require("./flexFormBlock-BfriicCb.cjs");
const checkBox = require("./checkBox-XhZyWpx8.cjs");
const server = require("../server.cjs");
require("./showError-CkeGKDwd.cjs");
require("node:stream");
require("node:path");
const _sfc_main$1 = {
  props: {
    domains: {
      type: Array,
      required: true
    }
  }
};
function _sfc_ssrRender$1(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  if ($props.domains.length) {
    _push(`<!--[--><p> 이메일 허용 목록이 활성화 되어 있습니다. <br>이메일 허용 목록에 존재하는 메일만 사용할 수 있습니다. </p><ul><!--[-->`);
    server.serverRenderer_cjs_prodExports.ssrRenderList($props.domains, (domain) => {
      _push(`<li>${server.serverRenderer_cjs_prodExports.ssrInterpolate(domain)}</li>`);
    });
    _push(`<!--]--></ul><!--]-->`);
  } else {
    _push(`<!---->`);
  }
}
const _sfc_setup$1 = _sfc_main$1.setup;
_sfc_main$1.setup = (props, ctx) => {
  const ssrContext = server.vueExports.useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/components/emailWhitelist.vue");
  return _sfc_setup$1 ? _sfc_setup$1(props, ctx) : void 0;
};
const EmailWhitelist = /* @__PURE__ */ server._export_sfc(_sfc_main$1, [["ssrRender", _sfc_ssrRender$1]]);
const _sfc_main = {
  components: {
    SeedForm: seedForm.SeedForm,
    FormErrorAlert: formErrorAlert.FormErrorAlert,
    FlexFormBlock: flexFormBlock.FlexFormBlock,
    InputField: inputField.InputField,
    GeneralButton: generalButton.GeneralButton,
    CheckBox: checkBox.CheckBox,
    EmailWhitelist
  },
  data() {
    return this.$store.state.viewData;
  }
};
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  const _component_FormErrorAlert = server.vueExports.resolveComponent("FormErrorAlert");
  const _component_SeedForm = server.vueExports.resolveComponent("SeedForm");
  const _component_FlexFormBlock = server.vueExports.resolveComponent("FlexFormBlock");
  const _component_CheckBox = server.vueExports.resolveComponent("CheckBox");
  const _component_InputField = server.vueExports.resolveComponent("InputField");
  const _component_EmailWhitelist = server.vueExports.resolveComponent("EmailWhitelist");
  const _component_GeneralButton = server.vueExports.resolveComponent("GeneralButton");
  _push(`<!--[-->`);
  _push(server.serverRenderer_cjs_prodExports.ssrRenderComponent(_component_FormErrorAlert, null, null, _parent));
  _push(server.serverRenderer_cjs_prodExports.ssrRenderComponent(_component_SeedForm, {
    method: "post",
    captcha: ""
  }, {
    default: server.vueExports.withCtx((_, _push2, _parent2, _scopeId) => {
      if (_push2) {
        _push2(server.serverRenderer_cjs_prodExports.ssrRenderComponent(_component_FlexFormBlock, null, {
          default: server.vueExports.withCtx((_2, _push3, _parent3, _scopeId2) => {
            if (_push3) {
              _push3(`<pre class="signup-terms" data-v-4306f9e7${_scopeId2}>${_ctx.terms ?? ""}</pre>`);
            } else {
              return [
                server.vueExports.createVNode("pre", {
                  class: "signup-terms",
                  innerHTML: _ctx.terms
                }, null, 8, ["innerHTML"])
              ];
            }
          }),
          _: 1
        }, _parent2, _scopeId));
        _push2(server.serverRenderer_cjs_prodExports.ssrRenderComponent(_component_FlexFormBlock, { name: "agree" }, {
          default: server.vueExports.withCtx((_2, _push3, _parent3, _scopeId2) => {
            if (_push3) {
              _push3(server.serverRenderer_cjs_prodExports.ssrRenderComponent(_component_CheckBox, { name: "agree" }, {
                default: server.vueExports.withCtx((_3, _push4, _parent4, _scopeId3) => {
                  if (_push4) {
                    _push4(`동의합니다.`);
                  } else {
                    return [
                      server.vueExports.createTextVNode("동의합니다.")
                    ];
                  }
                }),
                _: 1
              }, _parent3, _scopeId2));
            } else {
              return [
                server.vueExports.createVNode(_component_CheckBox, { name: "agree" }, {
                  default: server.vueExports.withCtx(() => [
                    server.vueExports.createTextVNode("동의합니다.")
                  ]),
                  _: 1
                })
              ];
            }
          }),
          _: 1
        }, _parent2, _scopeId));
        _push2(server.serverRenderer_cjs_prodExports.ssrRenderComponent(_component_FlexFormBlock, {
          label: "Email",
          inputId: "emailInput",
          name: "email"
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
        _push2(server.serverRenderer_cjs_prodExports.ssrRenderComponent(_component_EmailWhitelist, { domains: _ctx.emailWhitelist }, null, _parent2, _scopeId));
        _push2(server.serverRenderer_cjs_prodExports.ssrRenderComponent(_component_FlexFormBlock, {
          buttons: "",
          padding: ""
        }, {
          buttons: server.vueExports.withCtx((_2, _push3, _parent3, _scopeId2) => {
            if (_push3) {
              _push3(server.serverRenderer_cjs_prodExports.ssrRenderComponent(_component_GeneralButton, {
                type: "submit",
                theme: "primary"
              }, {
                default: server.vueExports.withCtx((_3, _push4, _parent4, _scopeId3) => {
                  if (_push4) {
                    _push4(`가입`);
                  } else {
                    return [
                      server.vueExports.createTextVNode("가입")
                    ];
                  }
                }),
                _: 1
              }, _parent3, _scopeId2));
            } else {
              return [
                server.vueExports.createVNode(_component_GeneralButton, {
                  type: "submit",
                  theme: "primary"
                }, {
                  default: server.vueExports.withCtx(() => [
                    server.vueExports.createTextVNode("가입")
                  ]),
                  _: 1
                })
              ];
            }
          }),
          _: 1
        }, _parent2, _scopeId));
      } else {
        return [
          server.vueExports.createVNode(_component_FlexFormBlock, null, {
            default: server.vueExports.withCtx(() => [
              server.vueExports.createVNode("pre", {
                class: "signup-terms",
                innerHTML: _ctx.terms
              }, null, 8, ["innerHTML"])
            ]),
            _: 1
          }),
          server.vueExports.createVNode(_component_FlexFormBlock, { name: "agree" }, {
            default: server.vueExports.withCtx(() => [
              server.vueExports.createVNode(_component_CheckBox, { name: "agree" }, {
                default: server.vueExports.withCtx(() => [
                  server.vueExports.createTextVNode("동의합니다.")
                ]),
                _: 1
              })
            ]),
            _: 1
          }),
          server.vueExports.createVNode(_component_FlexFormBlock, {
            label: "Email",
            inputId: "emailInput",
            name: "email"
          }, {
            default: server.vueExports.withCtx(() => [
              server.vueExports.createVNode(_component_InputField, {
                id: "emailInput",
                name: "email"
              })
            ]),
            _: 1
          }),
          server.vueExports.createVNode(_component_EmailWhitelist, { domains: _ctx.emailWhitelist }, null, 8, ["domains"]),
          server.vueExports.createVNode(_component_FlexFormBlock, {
            buttons: "",
            padding: ""
          }, {
            buttons: server.vueExports.withCtx(() => [
              server.vueExports.createVNode(_component_GeneralButton, {
                type: "submit",
                theme: "primary"
              }, {
                default: server.vueExports.withCtx(() => [
                  server.vueExports.createTextVNode("가입")
                ]),
                _: 1
              })
            ]),
            _: 1
          })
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
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/views/contents/member/signup.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const signup = /* @__PURE__ */ server._export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender], ["__scopeId", "data-v-4306f9e7"]]);
exports.default = signup;
