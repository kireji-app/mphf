return /* css */`

&>side-bar {
 position: absolute;
 top: 0;
 left: var(--tool-bar-width);
 width: var(--sidebar-view-width);
 bottom: 0;
}

@media (width > 424px) {

 &:has(side-bar) {
  --sidebar-width: calc(var(--tool-bar-width) + var(--sidebar-view-width));
 }
}

@media (width < 425px) {

 &:has(side-bar)>editor- {
  pointer-events: none;
 }

 &>width-handle {
  display: none;
 }

 &>side-bar {
  z-index: 10000;
  width: calc(var(--app-width) - var(--tool-bar-width));
 }
}

& #sidebar-view-header {
 position: absolute;
 z-index: 10;
 top: 0;
 left: 0;
 right: 0;
 margin: 0;
 padding: calc(var(--spacing) / 3);
 font-weight: 400;
 background-color: var(--bg-mode-er);
 font-size: var(--default-font-size);
 line-height: var(--item-line-height);
 white-space: pre;
 text-overflow: ellipsis;
 overflow: hidden;
}

& #sidebar-view {
 position: absolute;
 top: var(--item-group-height);
 right: 0;
 bottom: 0;
 left: 0;
 background-color: var(--bg-mode-est);
 overflow: clip;
}

& #sidebar-view>scroller->scroll-content>details {
 overflow: hidden;
 width: fit-content;
 width: 100%;
 padding: 0;
}

& #sidebar-view details {
 margin: 0;
 padding: 0;
}

& #sidebar-view summary {
 display: block;
 height: var(--item-line-height);
 line-height: var(--item-line-height);
 color: var(--fg-mode);
 padding: 0;
 white-space: pre;
 cursor: pointer;
 position: relative;
 text-overflow: ellipsis;
 overflow: hidden;
 outline: none;
}

& #sidebar-view summary[data-active] {
 background-color: var(--accent);
 color: var(--bg-mode-est);
 font-weight: 500;
}

& #sidebar-view summary:hover:not(:has(svg:hover)):not([data-active]) {
 background-color: var(--bg-mode-est);
 color: var(--fg-un-mode-est);
}

& #sidebar-view summary>svg:hover {
 stroke: var(--accent);
}

& #sidebar-view summary[data-active]>svg:hover {
 stroke: var(--bg-mode-er);
}

& #sidebar-view summary>.explore-toggle,
& #sidebar-view summary>img,
& #sidebar-view svg,
& outliner-spacer {
 stroke: var(--fg);
 vertical-align: top;
 display: inline-block;
 height: var(--item-line-height);
 width: var(--item-line-height);
 border-radius: calc(var(--item-icon-size) * 0.4 / 3);
 margin: 0;
 position: relative;
}

& outliner-spacer {
 width: calc(var(--depth) * var(--item-line-height) / 2);
 border-radius: 0;
 background:
  linear-gradient(to right, transparent 0%, transparent calc(100% - 1px), var(--bg-un-mode) calc(100% - 1px), var(--bg-un-mode) 100%) 0 0 / calc(var(--item-line-height) / 2) var(--item-line-height);
 /* border-right: 1px solid var(--bg-un-mode); */
}

& outliner-spacer:has(+ img) {
 width: calc((var(--depth) - 1) * var(--item-line-height) / 2);
 margin-right: var(--item-line-height);
}

/*
 & details.empty>summary>outliner-spacer:last-of-type {
  border: none;
 }
*/

& #sidebar-view summary>.explore-toggle,
& #sidebar-view summary>img,
& #sidebar-view svg {
 height: var(--item-icon-size);
 width: var(--item-icon-size);
 margin: calc((var(--item-line-height) - var(--item-icon-size)) / 2);
}

& #sidebar-view summary .label {
 padding-left: calc((var(--item-line-height) - var(--item-icon-size)) / 2);
 padding-right: calc(var(--item-line-height) - var(--item-icon-size));
 font-weight: 300;
}

& #sidebar-view summary .label.prototype {
 font-style: italic;
 font-weight: 100;
}

& #sidebar-view summary .label.clone {
 opacity: 50%;
}

& #sidebar-view summary .label.clone::after {
 content: " (clone)"
}

/* Modern */

body.modern & #sidebar-view-header {
 box-shadow:
  inset -2px 0 0 -1px var(--bg-un-mode);
}

body.modern & #sidebar-view {
 box-shadow:
  inset -2px 0 0 -1px var(--bg-un-mode);
}

body.modern.light & #sidebar-view {
 background-color: var(--bg-light-er);
}

body.modern.dark & #sidebar-view {
 background-color: var(--bg-mode-er);
}

body.modern & #sidebar-view summary {
 box-shadow:
  inset -2px 0 0 -1px var(--bg-un-mode);
}

/* nostalgic */

body.nostalgic &>side-bar {
 top: 6px;
 width: calc(var(--sidebar-view-width) - (var(--handle-thickness) / 2) - 2px);
 left: calc(6px + var(--tool-bar-width));
 bottom: 6px;
}


@media (width < 425px) {

 body.nostalgic &>side-bar {
  width: calc(var(--app-width) - var(--tool-bar-width) - 12px);
 }
}

body.nostalgic & side-bar::after {
 content: "";
 position: absolute;
 box-shadow: var(--deep-inset);
 top: -2px;
 bottom: -2px;
 left: -2px;
 right: -2px;
 pointer-events: none;
}

body.nostalgic & #sidebar-view-header {
 font-size: var(--default-font-size);
 padding: 0 4px;
 line-height: var(--item-group-height);
 box-shadow: var(--deep-outset);
 background-color: var(--bg);
}

body.nostalgic & #sidebar-view {
 background-color: var(--bg-page);
}

${KirejiSidebarWidth["domain.css"]}`