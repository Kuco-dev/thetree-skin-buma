"use strict";
const server = require("../server.cjs");
const _sfc_main = {};
function _sfc_ssrRender(_ctx, _push, _parent, _attrs) {
  _push(`<select${server.serverRenderer_cjs_prodExports.ssrRenderAttrs(_attrs)} data-v-1767636b>`);
  server.serverRenderer_cjs_prodExports.ssrRenderSlot(_ctx.$slots, "default", {}, null, _push, _parent);
  _push(`</select>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = server.vueExports.useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/components/selectMenu.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const SelectMenu = /* @__PURE__ */ server._export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender], ["__scopeId", "data-v-1767636b"]]);
exports.SelectMenu = SelectMenu;
