"use strict";
Object.defineProperty(exports, Symbol.toStringTag, { value: "Module" });
const seedForm = require("./seedForm-CqqYiIsK.cjs");
const formErrorAlert = require("./formErrorAlert-C4IUXUcf.cjs");
const seedFormBlock = require("./seedFormBlock-CjTx5H2c.cjs");
const seedFormInput = require("./seedFormInput-D9aT4LPH.cjs");
const seedButton = require("./seedButton-BF8dRxSz.cjs");
const server = require("../server.cjs");
require("./showError-CkeGKDwd.cjs");
require("node:stream");
require("node:path");
const _sfc_main = {
  components: {
    SeedForm: seedForm.SeedForm,
    FormErrorAlert: formErrorAlert.FormErrorAlert,
    SeedFormBlock: seedFormBlock.SeedFormBlock,
    SeedFormInput: seedFormInput.SeedFormInput,
    SeedButton: seedButton.SeedButton
  }
};
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  const _component_FormErrorAlert = server.vueExports.resolveComponent("FormErrorAlert");
  const _component_SeedForm = server.vueExports.resolveComponent("SeedForm");
  const _component_SeedFormBlock = server.vueExports.resolveComponent("SeedFormBlock");
  const _component_SeedFormInput = server.vueExports.resolveComponent("SeedFormInput");
  const _component_SeedButton = server.vueExports.resolveComponent("SeedButton");
  _push(`<!--[-->`);
  _push(server.serverRenderer_cjs_prodExports.ssrRenderComponent(_component_FormErrorAlert, null, null, _parent));
  _push(`<ol data-v-65e95e8d><li data-v-65e95e8d> 휴대 전화에 <b data-v-65e95e8d>Google Authenticator</b> 앱을 설치합니다. (<a href="https://play.google.com/store/apps/details?id=com.google.android.apps.authenticator2" rel="noopener" target="_blank" data-v-65e95e8d>Android</a> / <a href="https://itunes.apple.com/kr/app/google-authenticator/id388497605" rel="noopener" target="_blank" data-v-65e95e8d>iOS</a>) </li><li data-v-65e95e8d> 앱을 열고 바코드 스캔을 클릭해서 아래 QR코드를 스캔합니다. <br data-v-65e95e8d><img${server.serverRenderer_cjs_prodExports.ssrRenderAttr("src", _ctx.$store.state.viewData.qrcode)} data-v-65e95e8d></li><li data-v-65e95e8d> 표시되는 코드를 아래에 입력해서 활성화 합니다. </li></ol>`);
  _push(server.serverRenderer_cjs_prodExports.ssrRenderComponent(_component_SeedForm, { method: "post" }, {
    default: server.vueExports.withCtx((_, _push2, _parent2, _scopeId) => {
      if (_push2) {
        _push2(server.serverRenderer_cjs_prodExports.ssrRenderComponent(_component_SeedFormBlock, {
          label: "PIN",
          inputId: "pinInput",
          name: "pin"
        }, {
          default: server.vueExports.withCtx((_2, _push3, _parent3, _scopeId2) => {
            if (_push3) {
              _push3(server.serverRenderer_cjs_prodExports.ssrRenderComponent(_component_SeedFormInput, {
                type: "text",
                id: "pinInput",
                name: "pin",
                maxlength: "6"
              }, null, _parent3, _scopeId2));
            } else {
              return [
                server.vueExports.createVNode(_component_SeedFormInput, {
                  type: "text",
                  id: "pinInput",
                  name: "pin",
                  maxlength: "6"
                })
              ];
            }
          }),
          _: 1
        }, _parent2, _scopeId));
        _push2(`<div class="button-block" data-v-65e95e8d${_scopeId}>`);
        _push2(server.serverRenderer_cjs_prodExports.ssrRenderComponent(_component_SeedButton, { submit: "" }, {
          default: server.vueExports.withCtx((_2, _push3, _parent3, _scopeId2) => {
            if (_push3) {
              _push3(`활성화`);
            } else {
              return [
                server.vueExports.createTextVNode("활성화")
              ];
            }
          }),
          _: 1
        }, _parent2, _scopeId));
        _push2(`</div>`);
      } else {
        return [
          server.vueExports.createVNode(_component_SeedFormBlock, {
            label: "PIN",
            inputId: "pinInput",
            name: "pin"
          }, {
            default: server.vueExports.withCtx(() => [
              server.vueExports.createVNode(_component_SeedFormInput, {
                type: "text",
                id: "pinInput",
                name: "pin",
                maxlength: "6"
              })
            ]),
            _: 1
          }),
          server.vueExports.createVNode("div", { class: "button-block" }, [
            server.vueExports.createVNode(_component_SeedButton, { submit: "" }, {
              default: server.vueExports.withCtx(() => [
                server.vueExports.createTextVNode("활성화")
              ]),
              _: 1
            })
          ])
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
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/views/contents/member/activate_otp.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const activate_otp = /* @__PURE__ */ server._export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender], ["__scopeId", "data-v-65e95e8d"]]);
exports.default = activate_otp;
