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
    type: String,
    theme: String,
    href: [String, Object],
    nofollow: Boolean,
    size: String,
    disabled: Boolean,
    block: Boolean,
    value: String,
    whenClick: Function
  },
  emits: ["click"],
  methods: {
    click(e) {
      var _a;
      (_a = this.whenClick) == null ? void 0 : _a.call(this, e);
      this.$emit("click", e);
    }
  },
  computed: {
    disable() {
      return this.disabled || this.submittingSeedForm;
    },
    buttonClass() {
      const result = ["button"];
      switch (this.theme) {
        case "secondary":
          result.push("button-secondary");
          break;
        case "primary":
          result.push("button-primary");
          break;
        case "danger":
          result.push("button-danger");
          break;
        case "super":
          result.push("button-super");
          break;
        case "brand":
          result.push("button-brand");
          break;
      }
      if (this.disable) result.push("button-disabled");
      if (this.size === "small") result.push("button-small-size");
      else if (this.size === "big") result.push("button-big-size");
      if (this.block) result.push("button--block");
      return result;
    }
  }
};
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  const _component_NuxtLink = server.vueExports.resolveComponent("NuxtLink");
  if ($options.disable) {
    server.serverRenderer_cjs_prodExports.ssrRenderVNode(_push, server.vueExports.createVNode(server.vueExports.resolveDynamicComponent($props.block ? "div" : "span"), server.vueExports.mergeProps({
      role: "button",
      class: $options.buttonClass
    }, _attrs), {
      default: server.vueExports.withCtx((_, _push2, _parent2, _scopeId) => {
        if (_push2) {
          server.serverRenderer_cjs_prodExports.ssrRenderSlot(_ctx.$slots, "default", {}, null, _push2, _parent2, _scopeId);
        } else {
          return [
            server.vueExports.renderSlot(_ctx.$slots, "default")
          ];
        }
      }),
      _: 3
    }), _parent);
  } else if ($props.whenClick || $props.type === "event") {
    _push(`<a${server.serverRenderer_cjs_prodExports.ssrRenderAttrs(server.vueExports.mergeProps({
      href: "#",
      role: "button",
      class: $options.buttonClass
    }, _attrs))}>`);
    server.serverRenderer_cjs_prodExports.ssrRenderSlot(_ctx.$slots, "default", {}, null, _push, _parent);
    _push(`</a>`);
  } else if ($props.type === "submit" || $props.type === "reset") {
    _push(`<button${server.serverRenderer_cjs_prodExports.ssrRenderAttrs(server.vueExports.mergeProps({
      type: $props.type,
      class: $options.buttonClass
    }, _attrs))}>`);
    server.serverRenderer_cjs_prodExports.ssrRenderSlot(_ctx.$slots, "default", {}, null, _push, _parent);
    _push(`</button>`);
  } else {
    _push(server.serverRenderer_cjs_prodExports.ssrRenderComponent(_component_NuxtLink, server.vueExports.mergeProps({
      to: $props.href,
      rel: $props.nofollow ? "nofollow" : null,
      role: "button",
      class: $options.buttonClass
    }, _attrs), {
      default: server.vueExports.withCtx((_, _push2, _parent2, _scopeId) => {
        if (_push2) {
          server.serverRenderer_cjs_prodExports.ssrRenderSlot(_ctx.$slots, "default", {}, null, _push2, _parent2, _scopeId);
        } else {
          return [
            server.vueExports.renderSlot(_ctx.$slots, "default")
          ];
        }
      }),
      _: 3
    }, _parent));
  }
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = server.vueExports.useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/components/generalButton.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const GeneralButton = /* @__PURE__ */ server._export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
exports.GeneralButton = GeneralButton;
