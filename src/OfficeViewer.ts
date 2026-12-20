import { defineComponent, h, ref, onMounted, onUnmounted } from "vue";
import {
  Camera,
  Maximize,
  Minimize,
  Plus,
  Minus,
  Scan,
  Box,
  Monitor,
  Users,
  Armchair,
  ConciergeBell,
  Sofa,
  Coffee,
  MessagesSquare,
  Mouse,
  Move,
  MousePointer2,
  Layers,
  Download,
  X,
} from "lucide-vue-next";
import { viewer } from "./view";
const labels = [
  "全景",
  "办公区",
  "会议室",
  "总经理室",
  "前台",
  "会客室",
  "茶水间",
  "休闲区",
];
const icons = [
  Box,
  Monitor,
  Users,
  Armchair,
  ConciergeBell,
  Sofa,
  Coffee,
  MessagesSquare,
];
function setup() {
  const ready = ref(false),
    changed = ref(false),
    active = ref(0),
    glass = ref(true),
    full = ref(false),
    menu = ref(false),
    canvas = ref<HTMLCanvasElement>(),
    error = ref(false);
  let v: ReturnType<typeof viewer>;
  const sync = () => (full.value = !!document.fullscreenElement);
  onMounted(() => {
    try {
      v = viewer(canvas.value!, () => (ready.value = true));
    } catch (e) {
      console.error(e);
      error.value = true;
    }
    document.addEventListener("fullscreenchange", sync);
  });
  onUnmounted(() => {
    v?.dispose();
    document.removeEventListener("fullscreenchange", sync);
  });
  function go(i: number) {
    changed.value = i !== 0;
    v.show(i);
  }
  function btn(
    title: string,
    action: () => void,
    icon: typeof Box,
    text = "",
    cls = "",
  ) {
    return h(
      "button",
      { title, "aria-label": title, class: cls, onClick: action },
      [h(icon), text],
    );
  }
  return () =>
    h("main", { class: { detail: changed.value, failed: error.value } }, [
      !ready.value
        ? h("div", { class: "boot" }, error.value ? undefined : h("span", "3D"))
        : null,
      h("canvas", {
        ref: canvas,
        onPointerdown: () => (changed.value = true),
        onWheel: () => (changed.value = true),
      }),
      error.value
        ? h(
            "p",
            "三维场景无法启动，请使用支持 WebGL 2 的浏览器并启用硬件加速。",
          )
        : null,
      h("header", [
        h(
          "svg",
          { width: 44, height: 46, viewBox: "0 0 44 46", fill: "currentColor" },
          [
            h("path", {
              d: "M2 12 22 1l20 11-7 4-13-7-13 7zm0 3 7 4v12l10 5.5V25l-7-4v-3l10-5.5 10 5.5-7 4v23L2 32zm40 0v17l-14 8v-8l7-4v-9z",
              "fill-rule": "evenodd",
            }),
          ],
        ),
        h("div", [h("strong", "办公室漫游"), h("small", "OFFICE EXPLORER")]),
      ]),
      h("aside", [
        h(
          "button",
          {
            class: "panel switch",
            role: "switch",
            "aria-checked": glass.value,
            onClick: () => v.glass((glass.value = !glass.value)),
          },
          [h(Layers), "玻璃", h("i")],
        ),
        btn("导出截图", () => v.save(), Camera, "导出截图", "panel capture"),
        btn(
          full.value ? "退出全屏" : "全屏",
          async () => {
            try {
              if (document.fullscreenElement) await document.exitFullscreen();
              else if (!full.value)
                await document.documentElement.requestFullscreen();
              else full.value = false;
            } catch {
              full.value = !full.value;
            }
          },
          full.value ? Minimize : Maximize,
          "",
          "panel square",
        ),
      ]),
      h("section", { class: "panel" }, [
        btn("放大", () => v.zoom(0.78), Plus),
        btn("缩小", () => v.zoom(1.28), Minus),
        h("hr"),
        btn("恢复原图视角", () => go(0), Scan),
      ]),
      h("footer", [
        h(
          "nav",
          { class: "panel" },
          labels.map((label, i) =>
            btn(
              label,
              () => go(i),
              icons[i],
              label,
              active.value === i ? "active" : "",
            ),
          ),
        ),
        h("div", { class: "guide" }, [
          h(MousePointer2),
          "左键旋转",
          h(Move),
          "右键平移",
          h(Mouse),
          "滚轮缩放",
        ]),
      ]),
      document.querySelector("meta[name=standalone]")
        ? null
        : h("div", { class: "files" }, [
            menu.value
              ? h(
                  "div",
                  { class: "panel links" },
                  [
                    ["source.zip", "完整源码"],
                    ["preview.zip", "静态预览"],
                    ["office.png", "全景截图"],
                  ].map(([href, text]) => h("a", { href, download: "" }, text)),
                )
              : null,
            btn(
              "项目下载",
              () => (menu.value = !menu.value),
              menu.value ? X : Download,
              "",
              "panel square",
            ),
          ]),
    ]);
}

export default defineComponent({ name: "OfficeViewer", setup });
