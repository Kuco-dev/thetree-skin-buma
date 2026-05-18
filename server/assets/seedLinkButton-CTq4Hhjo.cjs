"use strict";
const server = require("../server.cjs");
const _sfc_main = {
  inject: {
    submittingSeedForm: {
      default: false
    }
  },
  components: {
    NuxtLink: server.NuxtLink
  },
  props: {
    to: {
      type: String,
      required: true
    },
    disabled: Boolean,
    large: Boolean,
    green: Boolean,
    submit: Boolean,
    info: Boolean,
    danger: Boolean,
    block: Boolean
  },
  computed: {
    disable() {
      return this.disabled || this.submittingSeedForm;
    }
  },
  methods: {
    clickBlocker(e) {
      if (this.disable) {
        e.preventDefault();
        e.stopPropagation();
      }
    }
  }
};
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  const _component_NuxtLink = server.vueExports.resolveComponent("NuxtLink");
  _push(server.serverRenderer_cjs_prodExports.ssrRenderComponent(_component_NuxtLink, server.vueExports.mergeProps({
    to: _ctx.$props.to,
    disabled: $options.disable || null,
    onClick: $options.clickBlocker,
    class: {
      large: _ctx.$props.large,
      green: _ctx.$props.green,
      submit: _ctx.$props.submit,
      info: _ctx.$props.info,
      danger: _ctx.$props.danger,
      block: _ctx.$props.block
    }
  }, _attrs), {
    default: server.vueExports.withCtx((_, _push2, _parent2, _scopeId) => {
      if (_push2) {
        server.serverRenderer_cjs_prodExports.ssrRenderSlot(_ctx.$slots, "default", {}, null, _push2, _parent2, _scopeId);
      } else {
        return [
          server.vueExports.renderSlot(_ctx.$slots, "default", {}, void 0, true)
        ];
      }
    }),
    _: 3
  }, _parent));
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = server.vueExports.useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/components/seedLinkButton.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const SeedLinkButton = /* @__PURE__ */ server._export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender], ["__scopeId", "data-v-3f97caad"]]);
exports.SeedLinkButton = SeedLinkButton;
