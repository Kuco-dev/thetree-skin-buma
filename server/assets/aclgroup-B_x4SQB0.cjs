"use strict";
Object.defineProperty(exports, Symbol.toStringTag, { value: "Module" });
const server = require("../server.cjs");
const seedForm = require("./seedForm-CqqYiIsK.cjs");
const showError = require("./showError-CkeGKDwd.cjs");
const durationSelector = require("./durationSelector-DN8uiiun.cjs");
const seedButton = require("./seedButton-BF8dRxSz.cjs");
const prevNextBtn = require("./prevNextBtn-DaH7yMVB.cjs");
const heading = require("./heading-DaKgaeE6.cjs");
require("node:stream");
require("node:path");
require("./generalButton-DRUAizm2.cjs");
const _sfc_main = {
  mixins: [server.Common],
  components: {
    Modal: server.Modal,
    Heading: heading.Heading,
    LocalDate: server.LocalDate,
    PrevNextBtn: prevNextBtn.PrevNextBtn,
    SeedButton: seedButton.SeedButton,
    DurationSelector: durationSelector.DurationSelector,
    ShowError: showError.ShowError,
    SeedForm: seedForm.SeedForm,
    NuxtLink: server.NuxtLink
  },
  data() {
    return {
      mode: "ip",
      ip: "",
      username: "",
      showCreateModal: false,
      removeModal: {
        show: false,
        uuid: "",
        id: 0
      }
    };
  },
  computed: {
    pageProps() {
      const prevItem = this.data.prevItem;
      const nextItem = this.data.nextItem;
      return {
        prev: prevItem ? { query: { name: this.data.selectedGroup.name, until: prevItem } } : null,
        next: nextItem ? { query: { naem: this.data.selectedGroup.name, from: nextItem } } : null
      };
    }
  },
  methods: {
    goConfirm() {
      return confirm("go?");
    },
    openRemoveModal(item) {
      this.removeModal.uuid = item.uuid;
      this.removeModal.id = item.id;
      this.removeModal.show = true;
    },
    async deleteGroup(item) {
      if (!confirm(`${item.name} 그룹을 삭제하겠습니까?`)) return;
      await this.internalRequestAndProcess("/aclgroup/group_remove", {
        method: "POST",
        headers: {
          "Content-Type": "application/x-www-form-urlencoded"
        },
        body: new URLSearchParams({
          uuid: item.uuid
        }).toString()
      });
    }
  }
};
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  const _component_NuxtLink = server.vueExports.resolveComponent("NuxtLink");
  const _component_Heading = server.vueExports.resolveComponent("Heading");
  const _component_SeedForm = server.vueExports.resolveComponent("SeedForm");
  const _component_SeedButton = server.vueExports.resolveComponent("SeedButton");
  const _component_ShowError = server.vueExports.resolveComponent("ShowError");
  const _component_DurationSelector = server.vueExports.resolveComponent("DurationSelector");
  const _component_PrevNextBtn = server.vueExports.resolveComponent("PrevNextBtn");
  const _component_LocalDate = server.vueExports.resolveComponent("LocalDate");
  const _component_Modal = server.vueExports.resolveComponent("Modal");
  _push(`<!--[--><ul data-v-dc52715b><!--[-->`);
  server.serverRenderer_cjs_prodExports.ssrRenderList(_ctx.data.aclGroups, (item) => {
    _push(`<li data-v-dc52715b>`);
    _push(server.serverRenderer_cjs_prodExports.ssrRenderComponent(_component_NuxtLink, {
      to: { query: { group: item.name } },
      class: { active: _ctx.data.selectedGroup.uuid === item.uuid }
    }, {
      default: server.vueExports.withCtx((_, _push2, _parent2, _scopeId) => {
        if (_push2) {
          _push2(`${server.serverRenderer_cjs_prodExports.ssrInterpolate(item.name)}`);
          if (item.deletable) {
            _push2(`<button data-v-dc52715b${_scopeId}>×</button>`);
          } else {
            _push2(`<!---->`);
          }
        } else {
          return [
            server.vueExports.createTextVNode(server.vueExports.toDisplayString(item.name), 1),
            item.deletable ? (server.vueExports.openBlock(), server.vueExports.createBlock("button", {
              key: 0,
              onClick: server.vueExports.withModifiers(($event) => $options.deleteGroup(item), ["prevent"])
            }, "×", 8, ["onClick"])) : server.vueExports.createCommentVNode("", true)
          ];
        }
      }),
      _: 2
    }, _parent));
    _push(`</li>`);
  });
  _push(`<!--]-->`);
  if (_ctx.data.permissions.aclgroup) {
    _push(`<li data-v-dc52715b><button data-v-dc52715b>+</button></li>`);
  } else {
    _push(`<!---->`);
  }
  _push(`</ul>`);
  if (_ctx.data.permissions.config) {
    _push(`<div class="config-block" data-v-dc52715b>`);
    _push(server.serverRenderer_cjs_prodExports.ssrRenderComponent(_component_Heading, {
      title: "그룹 설정",
      level: 4,
      folded: ""
    }, {
      default: server.vueExports.withCtx((_, _push2, _parent2, _scopeId) => {
        if (_push2) {
          _push2(server.serverRenderer_cjs_prodExports.ssrRenderComponent(_component_SeedForm, {
            method: "post",
            action: "/aclgroup/group_edit"
          }, {
            default: server.vueExports.withCtx((_2, _push3, _parent3, _scopeId2) => {
              if (_push3) {
                _push3(`<input type="hidden" name="uuid"${server.serverRenderer_cjs_prodExports.ssrRenderAttr("value", _ctx.data.selectedGroup.uuid)} data-v-dc52715b${_scopeId2}><div data-v-dc52715b${_scopeId2}><label for="nameInput" data-v-dc52715b${_scopeId2}>그룹 이름:</label><input id="nameInput" name="name"${server.serverRenderer_cjs_prodExports.ssrRenderAttr("value", _ctx.data.selectedGroup.name)} data-v-dc52715b${_scopeId2}></div><div data-v-dc52715b${_scopeId2}><label for="cssInput" data-v-dc52715b${_scopeId2}>이름 CSS:</label><input id="cssInput" name="userCSS"${server.serverRenderer_cjs_prodExports.ssrRenderAttr("value", _ctx.data.selectedGroup.userCSS)} data-v-dc52715b${_scopeId2}></div><div data-v-dc52715b${_scopeId2}><label for="aclMessageInput" data-v-dc52715b${_scopeId2}>ACL 메시지:</label><textarea id="aclMessageInput" name="aclMessage" rows="5" data-v-dc52715b${_scopeId2}>${server.serverRenderer_cjs_prodExports.ssrInterpolate(_ctx.data.selectedGroup.aclMessage)}</textarea></div><div data-v-dc52715b${_scopeId2}><input id="forBlockInput" name="forBlock" type="checkbox" value="Y"${server.serverRenderer_cjs_prodExports.ssrIncludeBooleanAttr(_ctx.data.selectedGroup.forBlock) ? " checked" : ""} data-v-dc52715b${_scopeId2}><label for="forBlockInput" data-v-dc52715b${_scopeId2}>사용자 문서에 차단 틀 표시</label></div><div data-v-dc52715b${_scopeId2}><input id="isWarnInput" name="isWarn" type="checkbox" value="Y"${server.serverRenderer_cjs_prodExports.ssrIncludeBooleanAttr(_ctx.data.selectedGroup.isWarn) ? " checked" : ""} data-v-dc52715b${_scopeId2}><label for="isWarnInput" data-v-dc52715b${_scopeId2}>경고(직접 해제 가능)</label></div><div data-v-dc52715b${_scopeId2}><input id="noSignupInput" name="noSignup" type="checkbox" value="Y"${server.serverRenderer_cjs_prodExports.ssrIncludeBooleanAttr(_ctx.data.selectedGroup.noSignup) ? " checked" : ""} data-v-dc52715b${_scopeId2}><label for="noSignupInput" data-v-dc52715b${_scopeId2}>계정 만들기 차단</label></div><div data-v-dc52715b${_scopeId2}><label for="accessPermsInput" data-v-dc52715b${_scopeId2}>보기 권한</label><input id="accessPermsInput" name="accessPerms"${server.serverRenderer_cjs_prodExports.ssrRenderAttr("value", _ctx.data.selectedGroup.accessPerms.join(","))} data-v-dc52715b${_scopeId2}></div><div data-v-dc52715b${_scopeId2}><label for="addPermsInput" data-v-dc52715b${_scopeId2}>추가 권한</label><input id="addPermsInput" name="addPerms"${server.serverRenderer_cjs_prodExports.ssrRenderAttr("value", _ctx.data.selectedGroup.addPerms.join(","))} data-v-dc52715b${_scopeId2}></div><div data-v-dc52715b${_scopeId2}><label for="removePermsInput" data-v-dc52715b${_scopeId2}>삭제 권한</label><input id="removePermsInput" name="removePerms"${server.serverRenderer_cjs_prodExports.ssrRenderAttr("value", _ctx.data.selectedGroup.removePerms.join(","))} data-v-dc52715b${_scopeId2}></div><div data-v-dc52715b${_scopeId2}><label for="deleteGroupPermsInput" data-v-dc52715b${_scopeId2}>그룹 삭제 권한</label><input id="deleteGroupPermsInput" name="deleteGroupPerms"${server.serverRenderer_cjs_prodExports.ssrRenderAttr("value", _ctx.data.selectedGroup.deleteGroupPerms.join(","))} data-v-dc52715b${_scopeId2}></div>`);
                _push3(server.serverRenderer_cjs_prodExports.ssrRenderComponent(_component_SeedButton, { submit: "" }, {
                  default: server.vueExports.withCtx((_3, _push4, _parent4, _scopeId3) => {
                    if (_push4) {
                      _push4(`적용`);
                    } else {
                      return [
                        server.vueExports.createTextVNode("적용")
                      ];
                    }
                  }),
                  _: 1
                }, _parent3, _scopeId2));
                _push3(`<hr data-v-dc52715b${_scopeId2}>`);
              } else {
                return [
                  server.vueExports.createVNode("input", {
                    type: "hidden",
                    name: "uuid",
                    value: _ctx.data.selectedGroup.uuid
                  }, null, 8, ["value"]),
                  server.vueExports.createVNode("div", null, [
                    server.vueExports.createVNode("label", { for: "nameInput" }, "그룹 이름:"),
                    server.vueExports.createVNode("input", {
                      id: "nameInput",
                      name: "name",
                      value: _ctx.data.selectedGroup.name
                    }, null, 8, ["value"])
                  ]),
                  server.vueExports.createVNode("div", null, [
                    server.vueExports.createVNode("label", { for: "cssInput" }, "이름 CSS:"),
                    server.vueExports.createVNode("input", {
                      id: "cssInput",
                      name: "userCSS",
                      value: _ctx.data.selectedGroup.userCSS
                    }, null, 8, ["value"])
                  ]),
                  server.vueExports.createVNode("div", null, [
                    server.vueExports.createVNode("label", { for: "aclMessageInput" }, "ACL 메시지:"),
                    server.vueExports.createVNode("textarea", {
                      id: "aclMessageInput",
                      name: "aclMessage",
                      rows: "5",
                      value: _ctx.data.selectedGroup.aclMessage
                    }, null, 8, ["value"])
                  ]),
                  server.vueExports.createVNode("div", null, [
                    server.vueExports.createVNode("input", {
                      id: "forBlockInput",
                      name: "forBlock",
                      type: "checkbox",
                      value: "Y",
                      checked: _ctx.data.selectedGroup.forBlock
                    }, null, 8, ["checked"]),
                    server.vueExports.createVNode("label", { for: "forBlockInput" }, "사용자 문서에 차단 틀 표시")
                  ]),
                  server.vueExports.createVNode("div", null, [
                    server.vueExports.createVNode("input", {
                      id: "isWarnInput",
                      name: "isWarn",
                      type: "checkbox",
                      value: "Y",
                      checked: _ctx.data.selectedGroup.isWarn
                    }, null, 8, ["checked"]),
                    server.vueExports.createVNode("label", { for: "isWarnInput" }, "경고(직접 해제 가능)")
                  ]),
                  server.vueExports.createVNode("div", null, [
                    server.vueExports.createVNode("input", {
                      id: "noSignupInput",
                      name: "noSignup",
                      type: "checkbox",
                      value: "Y",
                      checked: _ctx.data.selectedGroup.noSignup
                    }, null, 8, ["checked"]),
                    server.vueExports.createVNode("label", { for: "noSignupInput" }, "계정 만들기 차단")
                  ]),
                  server.vueExports.createVNode("div", null, [
                    server.vueExports.createVNode("label", { for: "accessPermsInput" }, "보기 권한"),
                    server.vueExports.createVNode("input", {
                      id: "accessPermsInput",
                      name: "accessPerms",
                      value: _ctx.data.selectedGroup.accessPerms.join(",")
                    }, null, 8, ["value"])
                  ]),
                  server.vueExports.createVNode("div", null, [
                    server.vueExports.createVNode("label", { for: "addPermsInput" }, "추가 권한"),
                    server.vueExports.createVNode("input", {
                      id: "addPermsInput",
                      name: "addPerms",
                      value: _ctx.data.selectedGroup.addPerms.join(",")
                    }, null, 8, ["value"])
                  ]),
                  server.vueExports.createVNode("div", null, [
                    server.vueExports.createVNode("label", { for: "removePermsInput" }, "삭제 권한"),
                    server.vueExports.createVNode("input", {
                      id: "removePermsInput",
                      name: "removePerms",
                      value: _ctx.data.selectedGroup.removePerms.join(",")
                    }, null, 8, ["value"])
                  ]),
                  server.vueExports.createVNode("div", null, [
                    server.vueExports.createVNode("label", { for: "deleteGroupPermsInput" }, "그룹 삭제 권한"),
                    server.vueExports.createVNode("input", {
                      id: "deleteGroupPermsInput",
                      name: "deleteGroupPerms",
                      value: _ctx.data.selectedGroup.deleteGroupPerms.join(",")
                    }, null, 8, ["value"])
                  ]),
                  server.vueExports.createVNode(_component_SeedButton, { submit: "" }, {
                    default: server.vueExports.withCtx(() => [
                      server.vueExports.createTextVNode("적용")
                    ]),
                    _: 1
                  }),
                  server.vueExports.createVNode("hr")
                ];
              }
            }),
            _: 1
          }, _parent2, _scopeId));
        } else {
          return [
            server.vueExports.createVNode(_component_SeedForm, {
              method: "post",
              action: "/aclgroup/group_edit"
            }, {
              default: server.vueExports.withCtx(() => [
                server.vueExports.createVNode("input", {
                  type: "hidden",
                  name: "uuid",
                  value: _ctx.data.selectedGroup.uuid
                }, null, 8, ["value"]),
                server.vueExports.createVNode("div", null, [
                  server.vueExports.createVNode("label", { for: "nameInput" }, "그룹 이름:"),
                  server.vueExports.createVNode("input", {
                    id: "nameInput",
                    name: "name",
                    value: _ctx.data.selectedGroup.name
                  }, null, 8, ["value"])
                ]),
                server.vueExports.createVNode("div", null, [
                  server.vueExports.createVNode("label", { for: "cssInput" }, "이름 CSS:"),
                  server.vueExports.createVNode("input", {
                    id: "cssInput",
                    name: "userCSS",
                    value: _ctx.data.selectedGroup.userCSS
                  }, null, 8, ["value"])
                ]),
                server.vueExports.createVNode("div", null, [
                  server.vueExports.createVNode("label", { for: "aclMessageInput" }, "ACL 메시지:"),
                  server.vueExports.createVNode("textarea", {
                    id: "aclMessageInput",
                    name: "aclMessage",
                    rows: "5",
                    value: _ctx.data.selectedGroup.aclMessage
                  }, null, 8, ["value"])
                ]),
                server.vueExports.createVNode("div", null, [
                  server.vueExports.createVNode("input", {
                    id: "forBlockInput",
                    name: "forBlock",
                    type: "checkbox",
                    value: "Y",
                    checked: _ctx.data.selectedGroup.forBlock
                  }, null, 8, ["checked"]),
                  server.vueExports.createVNode("label", { for: "forBlockInput" }, "사용자 문서에 차단 틀 표시")
                ]),
                server.vueExports.createVNode("div", null, [
                  server.vueExports.createVNode("input", {
                    id: "isWarnInput",
                    name: "isWarn",
                    type: "checkbox",
                    value: "Y",
                    checked: _ctx.data.selectedGroup.isWarn
                  }, null, 8, ["checked"]),
                  server.vueExports.createVNode("label", { for: "isWarnInput" }, "경고(직접 해제 가능)")
                ]),
                server.vueExports.createVNode("div", null, [
                  server.vueExports.createVNode("input", {
                    id: "noSignupInput",
                    name: "noSignup",
                    type: "checkbox",
                    value: "Y",
                    checked: _ctx.data.selectedGroup.noSignup
                  }, null, 8, ["checked"]),
                  server.vueExports.createVNode("label", { for: "noSignupInput" }, "계정 만들기 차단")
                ]),
                server.vueExports.createVNode("div", null, [
                  server.vueExports.createVNode("label", { for: "accessPermsInput" }, "보기 권한"),
                  server.vueExports.createVNode("input", {
                    id: "accessPermsInput",
                    name: "accessPerms",
                    value: _ctx.data.selectedGroup.accessPerms.join(",")
                  }, null, 8, ["value"])
                ]),
                server.vueExports.createVNode("div", null, [
                  server.vueExports.createVNode("label", { for: "addPermsInput" }, "추가 권한"),
                  server.vueExports.createVNode("input", {
                    id: "addPermsInput",
                    name: "addPerms",
                    value: _ctx.data.selectedGroup.addPerms.join(",")
                  }, null, 8, ["value"])
                ]),
                server.vueExports.createVNode("div", null, [
                  server.vueExports.createVNode("label", { for: "removePermsInput" }, "삭제 권한"),
                  server.vueExports.createVNode("input", {
                    id: "removePermsInput",
                    name: "removePerms",
                    value: _ctx.data.selectedGroup.removePerms.join(",")
                  }, null, 8, ["value"])
                ]),
                server.vueExports.createVNode("div", null, [
                  server.vueExports.createVNode("label", { for: "deleteGroupPermsInput" }, "그룹 삭제 권한"),
                  server.vueExports.createVNode("input", {
                    id: "deleteGroupPermsInput",
                    name: "deleteGroupPerms",
                    value: _ctx.data.selectedGroup.deleteGroupPerms.join(",")
                  }, null, 8, ["value"])
                ]),
                server.vueExports.createVNode(_component_SeedButton, { submit: "" }, {
                  default: server.vueExports.withCtx(() => [
                    server.vueExports.createTextVNode("적용")
                  ]),
                  _: 1
                }),
                server.vueExports.createVNode("hr")
              ]),
              _: 1
            })
          ];
        }
      }),
      _: 1
    }, _parent));
    _push(`</div>`);
  } else {
    _push(`<!---->`);
  }
  _push(server.serverRenderer_cjs_prodExports.ssrRenderComponent(_component_SeedForm, {
    class: "add-form",
    method: "post",
    action: "/aclgroup"
  }, {
    default: server.vueExports.withCtx((_, _push2, _parent2, _scopeId) => {
      if (_push2) {
        _push2(`<input type="hidden" name="group"${server.serverRenderer_cjs_prodExports.ssrRenderAttr("value", _ctx.data.selectedGroup.uuid)} data-v-dc52715b${_scopeId}><div class="form-block" data-v-dc52715b${_scopeId}><select name="mode" data-v-dc52715b${_scopeId}><option value="ip" data-v-dc52715b${server.serverRenderer_cjs_prodExports.ssrIncludeBooleanAttr(Array.isArray($data.mode) ? server.serverRenderer_cjs_prodExports.ssrLooseContain($data.mode, "ip") : server.serverRenderer_cjs_prodExports.ssrLooseEqual($data.mode, "ip")) ? " selected" : ""}${_scopeId}>아이피</option><option value="username" data-v-dc52715b${server.serverRenderer_cjs_prodExports.ssrIncludeBooleanAttr(Array.isArray($data.mode) ? server.serverRenderer_cjs_prodExports.ssrLooseContain($data.mode, "username") : server.serverRenderer_cjs_prodExports.ssrLooseEqual($data.mode, "username")) ? " selected" : ""}${_scopeId}>사용자 이름</option></select>`);
        _push2(server.serverRenderer_cjs_prodExports.ssrRenderComponent(_component_ShowError, { tag: "mode" }, null, _parent2, _scopeId));
        if ($data.mode === "ip") {
          _push2(`<input type="text" name="ip"${server.serverRenderer_cjs_prodExports.ssrRenderAttr("value", $data.ip)} placeholder="CIDR" data-v-dc52715b${_scopeId}>`);
        } else {
          _push2(`<input type="text" name="username"${server.serverRenderer_cjs_prodExports.ssrRenderAttr("value", $data.username)} placeholder="사용자 이름" data-v-dc52715b${_scopeId}>`);
        }
        _push2(server.serverRenderer_cjs_prodExports.ssrRenderComponent(_component_ShowError, { tag: $data.mode }, null, _parent2, _scopeId));
        _push2(`</div><div class="form-block" data-v-dc52715b${_scopeId}><label for="noteInput" data-v-dc52715b${_scopeId}>메모 :</label><input type="text" id="noteInput" name="note" data-v-dc52715b${_scopeId}>`);
        _push2(server.serverRenderer_cjs_prodExports.ssrRenderComponent(_component_ShowError, { tag: "note" }, null, _parent2, _scopeId));
        _push2(`</div><div class="form-block" data-v-dc52715b${_scopeId}><label data-v-dc52715b${_scopeId}>기간 :</label>`);
        _push2(server.serverRenderer_cjs_prodExports.ssrRenderComponent(_component_DurationSelector, { name: "duration" }, null, _parent2, _scopeId));
        _push2(server.serverRenderer_cjs_prodExports.ssrRenderComponent(_component_ShowError, { tag: "duration" }, null, _parent2, _scopeId));
        _push2(`</div>`);
        if (_ctx.data.permissions.hidelog) {
          _push2(`<div class="form-block" data-v-dc52715b${_scopeId}><label for="hidelogInput" data-v-dc52715b${_scopeId}>hidelog :</label><input type="checkbox" id="hidelogInput" name="hidelog" value="Y" data-v-dc52715b${_scopeId}>`);
          _push2(server.serverRenderer_cjs_prodExports.ssrRenderComponent(_component_ShowError, { tag: "hidelog" }, null, _parent2, _scopeId));
          _push2(`</div>`);
        } else {
          _push2(`<!---->`);
        }
        _push2(server.serverRenderer_cjs_prodExports.ssrRenderComponent(_component_SeedButton, {
          disabled: !_ctx.data.addable,
          submit: ""
        }, {
          default: server.vueExports.withCtx((_2, _push3, _parent3, _scopeId2) => {
            if (_push3) {
              _push3(`추가`);
            } else {
              return [
                server.vueExports.createTextVNode("추가")
              ];
            }
          }),
          _: 1
        }, _parent2, _scopeId));
      } else {
        return [
          server.vueExports.createVNode("input", {
            type: "hidden",
            name: "group",
            value: _ctx.data.selectedGroup.uuid
          }, null, 8, ["value"]),
          server.vueExports.createVNode("div", { class: "form-block" }, [
            server.vueExports.withDirectives(server.vueExports.createVNode("select", {
              name: "mode",
              "onUpdate:modelValue": ($event) => $data.mode = $event
            }, [
              server.vueExports.createVNode("option", { value: "ip" }, "아이피"),
              server.vueExports.createVNode("option", { value: "username" }, "사용자 이름")
            ], 8, ["onUpdate:modelValue"]), [
              [server.vueExports.vModelSelect, $data.mode]
            ]),
            server.vueExports.createVNode(_component_ShowError, { tag: "mode" }),
            $data.mode === "ip" ? server.vueExports.withDirectives((server.vueExports.openBlock(), server.vueExports.createBlock("input", {
              key: 0,
              type: "text",
              name: "ip",
              "onUpdate:modelValue": ($event) => $data.ip = $event,
              placeholder: "CIDR"
            }, null, 8, ["onUpdate:modelValue"])), [
              [server.vueExports.vModelText, $data.ip]
            ]) : server.vueExports.withDirectives((server.vueExports.openBlock(), server.vueExports.createBlock("input", {
              key: 1,
              type: "text",
              name: "username",
              "onUpdate:modelValue": ($event) => $data.username = $event,
              placeholder: "사용자 이름"
            }, null, 8, ["onUpdate:modelValue"])), [
              [server.vueExports.vModelText, $data.username]
            ]),
            server.vueExports.createVNode(_component_ShowError, { tag: $data.mode }, null, 8, ["tag"])
          ]),
          server.vueExports.createVNode("div", { class: "form-block" }, [
            server.vueExports.createVNode("label", { for: "noteInput" }, "메모 :"),
            server.vueExports.createVNode("input", {
              type: "text",
              id: "noteInput",
              name: "note"
            }),
            server.vueExports.createVNode(_component_ShowError, { tag: "note" })
          ]),
          server.vueExports.createVNode("div", { class: "form-block" }, [
            server.vueExports.createVNode("label", null, "기간 :"),
            server.vueExports.createVNode(_component_DurationSelector, { name: "duration" }),
            server.vueExports.createVNode(_component_ShowError, { tag: "duration" })
          ]),
          _ctx.data.permissions.hidelog ? (server.vueExports.openBlock(), server.vueExports.createBlock("div", {
            key: 0,
            class: "form-block"
          }, [
            server.vueExports.createVNode("label", { for: "hidelogInput" }, "hidelog :"),
            server.vueExports.createVNode("input", {
              type: "checkbox",
              id: "hidelogInput",
              name: "hidelog",
              value: "Y"
            }),
            server.vueExports.createVNode(_component_ShowError, { tag: "hidelog" })
          ])) : server.vueExports.createCommentVNode("", true),
          server.vueExports.createVNode(_component_SeedButton, {
            disabled: !_ctx.data.addable,
            submit: ""
          }, {
            default: server.vueExports.withCtx(() => [
              server.vueExports.createTextVNode("추가")
            ]),
            _: 1
          }, 8, ["disabled"])
        ];
      }
    }),
    _: 1
  }, _parent));
  _push(server.serverRenderer_cjs_prodExports.ssrRenderComponent(_component_PrevNextBtn, server.vueExports.mergeProps({ flex: "" }, $options.pageProps), null, _parent));
  _push(server.serverRenderer_cjs_prodExports.ssrRenderComponent(_component_SeedForm, { class: "id-input-form" }, {
    default: server.vueExports.withCtx((_, _push2, _parent2, _scopeId) => {
      if (_push2) {
        _push2(`<div class="form-block" data-v-dc52715b${_scopeId}><input type="hidden" name="group"${server.serverRenderer_cjs_prodExports.ssrRenderAttr("value", _ctx.data.selectedGroup.name)} data-v-dc52715b${_scopeId}><input type="text" name="from" placeholder="ID" data-v-dc52715b${_scopeId}>`);
        _push2(server.serverRenderer_cjs_prodExports.ssrRenderComponent(_component_SeedButton, { submit: "" }, {
          default: server.vueExports.withCtx((_2, _push3, _parent3, _scopeId2) => {
            if (_push3) {
              _push3(`Go`);
            } else {
              return [
                server.vueExports.createTextVNode("Go")
              ];
            }
          }),
          _: 1
        }, _parent2, _scopeId));
        _push2(`</div>`);
      } else {
        return [
          server.vueExports.createVNode("div", { class: "form-block" }, [
            server.vueExports.createVNode("input", {
              type: "hidden",
              name: "group",
              value: _ctx.data.selectedGroup.name
            }, null, 8, ["value"]),
            server.vueExports.createVNode("input", {
              type: "text",
              name: "from",
              placeholder: "ID"
            }),
            server.vueExports.createVNode(_component_SeedButton, { submit: "" }, {
              default: server.vueExports.withCtx(() => [
                server.vueExports.createTextVNode("Go")
              ]),
              _: 1
            })
          ])
        ];
      }
    }),
    _: 1
  }, _parent));
  _push(`<table data-v-dc52715b><colgroup data-v-dc52715b><col style="${server.serverRenderer_cjs_prodExports.ssrRenderStyle({ "width": "150px" })}" data-v-dc52715b><col style="${server.serverRenderer_cjs_prodExports.ssrRenderStyle({ "width": "150px" })}" data-v-dc52715b><col data-v-dc52715b><col style="${server.serverRenderer_cjs_prodExports.ssrRenderStyle({ "width": "200px" })}" data-v-dc52715b><col style="${server.serverRenderer_cjs_prodExports.ssrRenderStyle({ "width": "160px" })}" data-v-dc52715b><col style="${server.serverRenderer_cjs_prodExports.ssrRenderStyle({ "width": "60px" })}" data-v-dc52715b></colgroup><thead data-v-dc52715b><tr data-v-dc52715b><th data-v-dc52715b>ID</th><th data-v-dc52715b>대상</th><th data-v-dc52715b>메모</th><th data-v-dc52715b>생성일</th><th data-v-dc52715b>만료일</th><th data-v-dc52715b>작업</th></tr></thead><tbody data-v-dc52715b><!--[-->`);
  server.serverRenderer_cjs_prodExports.ssrRenderList(_ctx.data.groupItems, (item) => {
    var _a, _b;
    _push(`<tr data-v-dc52715b><td data-v-dc52715b>${server.serverRenderer_cjs_prodExports.ssrInterpolate(item.id)}</td><td data-v-dc52715b>${server.serverRenderer_cjs_prodExports.ssrInterpolate(((_a = item.user) == null ? void 0 : _a.name) || item.ip || ((_b = item.user) == null ? void 0 : _b.uuid))}</td><td data-v-dc52715b>${server.serverRenderer_cjs_prodExports.ssrInterpolate(item.note)}</td><td data-v-dc52715b>`);
    _push(server.serverRenderer_cjs_prodExports.ssrRenderComponent(_component_LocalDate, {
      date: item.createdAt
    }, null, _parent));
    _push(`</td><td data-v-dc52715b>`);
    if (item.expiresAt) {
      _push(server.serverRenderer_cjs_prodExports.ssrRenderComponent(_component_LocalDate, {
        date: item.expiresAt
      }, null, _parent));
    } else {
      _push(`<!--[-->영구<!--]-->`);
    }
    _push(`</td><td data-v-dc52715b>`);
    _push(server.serverRenderer_cjs_prodExports.ssrRenderComponent(_component_SeedButton, {
      disabled: !_ctx.data.removable,
      danger: "",
      onClick: ($event) => $options.openRemoveModal(item)
    }, {
      default: server.vueExports.withCtx((_, _push2, _parent2, _scopeId) => {
        if (_push2) {
          _push2(`삭제`);
        } else {
          return [
            server.vueExports.createTextVNode("삭제")
          ];
        }
      }),
      _: 2
    }, _parent));
    _push(`</td></tr>`);
  });
  _push(`<!--]--></tbody></table>`);
  _push(server.serverRenderer_cjs_prodExports.ssrRenderComponent(_component_PrevNextBtn, server.vueExports.mergeProps({ flex: "" }, $options.pageProps), null, _parent));
  _push(server.serverRenderer_cjs_prodExports.ssrRenderComponent(_component_Modal, {
    modelValue: $data.showCreateModal,
    "onUpdate:modelValue": ($event) => $data.showCreateModal = $event,
    class: "aclgroup-modal"
  }, {
    default: server.vueExports.withCtx((props, _push2, _parent2, _scopeId) => {
      if (_push2) {
        _push2(server.serverRenderer_cjs_prodExports.ssrRenderComponent(_component_SeedForm, {
          beforeSubmit: $options.goConfirm,
          afterSubmit: _ctx.close,
          method: "post",
          action: "/aclgroup/group_add"
        }, {
          default: server.vueExports.withCtx((_, _push3, _parent3, _scopeId2) => {
            if (_push3) {
              _push3(`<h4 data-v-dc52715b${_scopeId2}>ACL그룹 생성</h4><div data-v-dc52715b${_scopeId2}><p data-v-dc52715b${_scopeId2}>그룹 이름:</p><input type="text" name="name" data-v-dc52715b${_scopeId2}>`);
              _push3(server.serverRenderer_cjs_prodExports.ssrRenderComponent(_component_ShowError, { tag: "name" }, null, _parent3, _scopeId2));
              _push3(`</div><div class="button-block" data-v-dc52715b${_scopeId2}>`);
              _push3(server.serverRenderer_cjs_prodExports.ssrRenderComponent(_component_SeedButton, {
                large: "",
                submit: ""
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
              _push3(server.serverRenderer_cjs_prodExports.ssrRenderComponent(_component_SeedButton, {
                large: "",
                type: "button",
                onClick: props.close
              }, {
                default: server.vueExports.withCtx((_2, _push4, _parent4, _scopeId3) => {
                  if (_push4) {
                    _push4(`취소`);
                  } else {
                    return [
                      server.vueExports.createTextVNode("취소")
                    ];
                  }
                }),
                _: 2
              }, _parent3, _scopeId2));
              _push3(`</div>`);
            } else {
              return [
                server.vueExports.createVNode("h4", null, "ACL그룹 생성"),
                server.vueExports.createVNode("div", null, [
                  server.vueExports.createVNode("p", null, "그룹 이름:"),
                  server.vueExports.createVNode("input", {
                    type: "text",
                    name: "name"
                  }),
                  server.vueExports.createVNode(_component_ShowError, { tag: "name" })
                ]),
                server.vueExports.createVNode("div", { class: "button-block" }, [
                  server.vueExports.createVNode(_component_SeedButton, {
                    large: "",
                    submit: ""
                  }, {
                    default: server.vueExports.withCtx(() => [
                      server.vueExports.createTextVNode("생성")
                    ]),
                    _: 1
                  }),
                  server.vueExports.createVNode(_component_SeedButton, {
                    large: "",
                    type: "button",
                    onClick: props.close
                  }, {
                    default: server.vueExports.withCtx(() => [
                      server.vueExports.createTextVNode("취소")
                    ]),
                    _: 2
                  }, 1032, ["onClick"])
                ])
              ];
            }
          }),
          _: 2
        }, _parent2, _scopeId));
      } else {
        return [
          server.vueExports.createVNode(_component_SeedForm, {
            beforeSubmit: $options.goConfirm,
            afterSubmit: _ctx.close,
            method: "post",
            action: "/aclgroup/group_add"
          }, {
            default: server.vueExports.withCtx(() => [
              server.vueExports.createVNode("h4", null, "ACL그룹 생성"),
              server.vueExports.createVNode("div", null, [
                server.vueExports.createVNode("p", null, "그룹 이름:"),
                server.vueExports.createVNode("input", {
                  type: "text",
                  name: "name"
                }),
                server.vueExports.createVNode(_component_ShowError, { tag: "name" })
              ]),
              server.vueExports.createVNode("div", { class: "button-block" }, [
                server.vueExports.createVNode(_component_SeedButton, {
                  large: "",
                  submit: ""
                }, {
                  default: server.vueExports.withCtx(() => [
                    server.vueExports.createTextVNode("생성")
                  ]),
                  _: 1
                }),
                server.vueExports.createVNode(_component_SeedButton, {
                  large: "",
                  type: "button",
                  onClick: props.close
                }, {
                  default: server.vueExports.withCtx(() => [
                    server.vueExports.createTextVNode("취소")
                  ]),
                  _: 2
                }, 1032, ["onClick"])
              ])
            ]),
            _: 2
          }, 1032, ["beforeSubmit", "afterSubmit"])
        ];
      }
    }),
    _: 1
  }, _parent));
  _push(server.serverRenderer_cjs_prodExports.ssrRenderComponent(_component_Modal, {
    modelValue: $data.removeModal.show,
    "onUpdate:modelValue": ($event) => $data.removeModal.show = $event,
    class: "aclgroup-modal"
  }, {
    default: server.vueExports.withCtx((props, _push2, _parent2, _scopeId) => {
      if (_push2) {
        _push2(server.serverRenderer_cjs_prodExports.ssrRenderComponent(_component_SeedForm, {
          afterSubmit: _ctx.close,
          method: "post",
          action: "/aclgroup/remove"
        }, {
          default: server.vueExports.withCtx((_, _push3, _parent3, _scopeId2) => {
            if (_push3) {
              _push3(`<input type="hidden" name="uuid"${server.serverRenderer_cjs_prodExports.ssrRenderAttr("value", $data.removeModal.uuid)} data-v-dc52715b${_scopeId2}><input type="hidden" name="group"${server.serverRenderer_cjs_prodExports.ssrRenderAttr("value", _ctx.data.selectedGroup.uuid)} data-v-dc52715b${_scopeId2}><h4 data-v-dc52715b${_scopeId2}>ACL 요소 제거</h4><div data-v-dc52715b${_scopeId2}><p data-v-dc52715b${_scopeId2}>ID:</p><span data-v-dc52715b${_scopeId2}>${server.serverRenderer_cjs_prodExports.ssrInterpolate($data.removeModal.id)}</span></div><div data-v-dc52715b${_scopeId2}><p data-v-dc52715b${_scopeId2}>메모:</p><input type="text" name="note" data-v-dc52715b${_scopeId2}>`);
              _push3(server.serverRenderer_cjs_prodExports.ssrRenderComponent(_component_ShowError, { tag: "note" }, null, _parent3, _scopeId2));
              _push3(`</div>`);
              if (_ctx.data.permissions.hidelog) {
                _push3(`<div class="form-block" data-v-dc52715b${_scopeId2}><p data-v-dc52715b${_scopeId2}>hidelog:</p><input type="checkbox" name="hidelog" value="Y" data-v-dc52715b${_scopeId2}></div>`);
              } else {
                _push3(`<!---->`);
              }
              _push3(`<div class="button-block" data-v-dc52715b${_scopeId2}>`);
              _push3(server.serverRenderer_cjs_prodExports.ssrRenderComponent(_component_SeedButton, {
                large: "",
                submit: "",
                onClick: props.close
              }, {
                default: server.vueExports.withCtx((_2, _push4, _parent4, _scopeId3) => {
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
              _push3(server.serverRenderer_cjs_prodExports.ssrRenderComponent(_component_SeedButton, {
                large: "",
                type: "button",
                onClick: props.close
              }, {
                default: server.vueExports.withCtx((_2, _push4, _parent4, _scopeId3) => {
                  if (_push4) {
                    _push4(`취소`);
                  } else {
                    return [
                      server.vueExports.createTextVNode("취소")
                    ];
                  }
                }),
                _: 2
              }, _parent3, _scopeId2));
              _push3(`</div>`);
            } else {
              return [
                server.vueExports.createVNode("input", {
                  type: "hidden",
                  name: "uuid",
                  value: $data.removeModal.uuid
                }, null, 8, ["value"]),
                server.vueExports.createVNode("input", {
                  type: "hidden",
                  name: "group",
                  value: _ctx.data.selectedGroup.uuid
                }, null, 8, ["value"]),
                server.vueExports.createVNode("h4", null, "ACL 요소 제거"),
                server.vueExports.createVNode("div", null, [
                  server.vueExports.createVNode("p", null, "ID:"),
                  server.vueExports.createVNode("span", null, server.vueExports.toDisplayString($data.removeModal.id), 1)
                ]),
                server.vueExports.createVNode("div", null, [
                  server.vueExports.createVNode("p", null, "메모:"),
                  server.vueExports.createVNode("input", {
                    type: "text",
                    name: "note"
                  }),
                  server.vueExports.createVNode(_component_ShowError, { tag: "note" })
                ]),
                _ctx.data.permissions.hidelog ? (server.vueExports.openBlock(), server.vueExports.createBlock("div", {
                  key: 0,
                  class: "form-block"
                }, [
                  server.vueExports.createVNode("p", null, "hidelog:"),
                  server.vueExports.createVNode("input", {
                    type: "checkbox",
                    name: "hidelog",
                    value: "Y"
                  })
                ])) : server.vueExports.createCommentVNode("", true),
                server.vueExports.createVNode("div", { class: "button-block" }, [
                  server.vueExports.createVNode(_component_SeedButton, {
                    large: "",
                    submit: "",
                    onClick: props.close
                  }, {
                    default: server.vueExports.withCtx(() => [
                      server.vueExports.createTextVNode("삭제")
                    ]),
                    _: 2
                  }, 1032, ["onClick"]),
                  server.vueExports.createVNode(_component_SeedButton, {
                    large: "",
                    type: "button",
                    onClick: props.close
                  }, {
                    default: server.vueExports.withCtx(() => [
                      server.vueExports.createTextVNode("취소")
                    ]),
                    _: 2
                  }, 1032, ["onClick"])
                ])
              ];
            }
          }),
          _: 2
        }, _parent2, _scopeId));
      } else {
        return [
          server.vueExports.createVNode(_component_SeedForm, {
            afterSubmit: _ctx.close,
            method: "post",
            action: "/aclgroup/remove"
          }, {
            default: server.vueExports.withCtx(() => [
              server.vueExports.createVNode("input", {
                type: "hidden",
                name: "uuid",
                value: $data.removeModal.uuid
              }, null, 8, ["value"]),
              server.vueExports.createVNode("input", {
                type: "hidden",
                name: "group",
                value: _ctx.data.selectedGroup.uuid
              }, null, 8, ["value"]),
              server.vueExports.createVNode("h4", null, "ACL 요소 제거"),
              server.vueExports.createVNode("div", null, [
                server.vueExports.createVNode("p", null, "ID:"),
                server.vueExports.createVNode("span", null, server.vueExports.toDisplayString($data.removeModal.id), 1)
              ]),
              server.vueExports.createVNode("div", null, [
                server.vueExports.createVNode("p", null, "메모:"),
                server.vueExports.createVNode("input", {
                  type: "text",
                  name: "note"
                }),
                server.vueExports.createVNode(_component_ShowError, { tag: "note" })
              ]),
              _ctx.data.permissions.hidelog ? (server.vueExports.openBlock(), server.vueExports.createBlock("div", {
                key: 0,
                class: "form-block"
              }, [
                server.vueExports.createVNode("p", null, "hidelog:"),
                server.vueExports.createVNode("input", {
                  type: "checkbox",
                  name: "hidelog",
                  value: "Y"
                })
              ])) : server.vueExports.createCommentVNode("", true),
              server.vueExports.createVNode("div", { class: "button-block" }, [
                server.vueExports.createVNode(_component_SeedButton, {
                  large: "",
                  submit: "",
                  onClick: props.close
                }, {
                  default: server.vueExports.withCtx(() => [
                    server.vueExports.createTextVNode("삭제")
                  ]),
                  _: 2
                }, 1032, ["onClick"]),
                server.vueExports.createVNode(_component_SeedButton, {
                  large: "",
                  type: "button",
                  onClick: props.close
                }, {
                  default: server.vueExports.withCtx(() => [
                    server.vueExports.createTextVNode("취소")
                  ]),
                  _: 2
                }, 1032, ["onClick"])
              ])
            ]),
            _: 2
          }, 1032, ["afterSubmit"])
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
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/views/contents/admin/aclgroup.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const aclgroup = /* @__PURE__ */ server._export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender], ["__scopeId", "data-v-dc52715b"]]);
exports.default = aclgroup;
