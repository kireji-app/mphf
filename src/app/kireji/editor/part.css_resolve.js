return /* css */`

domain-rows {
 width: 100%;
 padding: calc(var(--spacing) * 0.75) var(--spacing);
 display: flex;
 flex-flow: column;
 gap: calc(var(--spacing) / 2.5);

 button {
  display: grid;
  grid-template-columns: 4fr 1fr 3em var(--domain-row-height);
  font-size: var(--default-font-size);
  line-height: var(--default-font-size);
  font-family: var(--system-ui-mono);
  text-overflow: ellipsis;
  white-space: nowrap;
  overflow: hidden;
  position: relative;
  text-align: left;
  width: 100%;
  background-color: var(--bg-mode-er);
  padding: var(--spacing);
  border-radius: calc(var(--spacing) / 1.5);
  box-shadow: inset 0 0 0 0.5px var(--bg-un-mode);

  &:hover {
   color: inherit;
   background-color: var(--bg);
  }

  body.nostalgic & {
   padding: calc(0.5 * var(--spacing));
   padding-top: 1px;
   padding-left: calc(2.25 * var(--spacing));
   box-shadow:
    inset 0 1px 0 0 var(--bg-light-er),
    inset 0 -1px 0 0 var(--bg-dark);

   &[data-drop-target] {
    padding-left: calc(2.5 * var(--spacing) + 1px);
    padding-right: calc(0.5 * var(--spacing) + 1px);
    padding-top: 2px;
    padding-bottom: calc(0.5 * var(--spacing) - 1px);
    box-shadow:
     inset 0 1px 0 0 var(--bg-dark-est),
     inset 0 -1px 0 0 var(--bg-light-est),
     inset 0 2px 0 0 var(--bg-dark),
     inset 0 -2px 0 0 var(--bg-dark),
     inset -1px 0 0 0 var(--bg-dark),
     inset 1px 0 0 0 var(--bg-dark),
     inset -2px 0 0 0 var(--bg),
     inset 2px 0 0 0 var(--bg);
    width: calc(100% + 2px);
    left: -1px;
   }
  }
 }
}

button {
 font-size: var(--default-font-size);
}

.part-kind {
 --hue: 0;
 --sat: 50%;
 --val: 50%;
 position: relative;
 display: inline-block;
 box-shadow: 0 0 0 1px hsl(var(--hue) var(--sat) calc(var(--val) / 1.5));
 background-color: hsl(var(--hue) calc(var(--sat) / 2) calc(var(--val) / 2));
 color: hsl(var(--hue) var(--sat) var(--val));
 padding: calc(var(--spacing) / 6) calc(var(--spacing) / 3);
 border-radius: calc(var(--spacing) / 3);
 font-size: calc(var(--default-font-size) * 0.75);
 line-height: var(--default-font-size);
 font-weight: 500;
 margin-right: calc(var(--spacing) / 2);
 text-transform: uppercase;

 &.domain {
  --hue: 0;
  --sat: 0;
  --val: 100%;
 }

 &.data {
  --hue: 210;
  --val: 75%;
  --sat: 100%;
 }

 &.action {
  --hue: 270;
  --val: 70%;
  --sat: 80%;
 }

 &.get,
 &.set {
  --hue: 65;
 }

 &.lazy {
  --hue: 180;
  --sat: 100%;
 }

 >* {
  height: var(--default-font-size);
  width: var(--default-font-size);
  font-size: var(--default-font-size);
  line-height: var(--default-font-size);
  text-align: center;
  left: 0;
  top: 0;
  vertical-align: text-bottom;
  margin-right: calc(var(--spacing) / 3);
 }
}

.part-summary {
 display: flex;
 flex-flow: column nowrap;
 justify-content: space-around;
}

.part-summary>h3 {
 margin: 0;
 font-size: calc(var(--default-font-size) * 1.5);
 line-height: 1em;

 .part-kind {
  vertical-align: middle;
 }
}

.part-size,
.part-index,
.part-label {
 line-height: var(--domain-row-height);
}

.part-kind,
.part-size,
.part-index {
 text-align: right;
}

.part-size {
 font-size: calc(var(--default-font-size) * 0.9);
}

.part-index {
 font-size: calc(var(--default-font-size) * 0.8);
 color: var(--fg-mode-er);
}

.author.project {
 display: inline-block;
 height: var(--domain-row-height);
 width: var(--domain-row-height);
 background-color: var(--fg-mode-er);
 transform-origin: right;
 transform: scale(0.4);
 border-radius: 50%;
}

editor- {
 position: absolute;
 top: 0;
 left: var(--sidebar-width);
 right: 0;
 bottom: 0;
 --domain-row-height: calc(var(--default-font-size) + (var(--spacing) / 3));
}

editor-view {
 container-type: inline-size;
 container-name: editor-view;
 position: absolute;
 top: calc(var(--item-group-height) + var(--crumbs-height));
 left: 0;
 right: 0;
 bottom: 0;
 overflow: clip;

 >scroller- {
  &:has(#code-viewer) {
   --code-line-height: calc(var(--default-font-size) + 4px);
   line-height: var(--code-line-height);
   >scroll-content {
    padding: 0;
   }
  }
  >scroll-content {
   padding: 0;
   gap: 0;
   display: flex;
   flex-flow: column;
   >section>h1 {
    text-overflow: ellipsis;
    white-space: nowrap;
    overflow: hidden;
   }

   &:has(>.image-view) {
    height: 100%;
    overflow: hidden;

    >.image-view {
     margin: var(--spacing);
     background-size: contain;
     background-repeat: none;
    }

    >:not(.image-view) {
     position: absolute;
     --height: calc(2 * var(--spacing));
     height: var(--height);
     right: var(--spacing);
     color: var(--dark-fg);
     background-color: var(--dark-bg);
     font-size: calc(1.25 * var(--spacing));
     line-height: var(--spacing);
     padding: calc(var(--spacing) / 2);

     &.image-progress {
      top: var(--spacing);
     }

     &.previous-image-arrow,
     &.next-image-arrow {
      top: calc(50% - (var(--height) / 2));
     }

     &.previous-image-arrow {
      right: unset;
      left: var(--spacing);
     }

     &.download-image-arrow {
      bottom: var(--spacing);
     }
    }
   }
  }
 }

 body.nostalgic & {
  body.light & {
   background-color: white;
  }

  body.dark & {
   background-color: var(--bg);
  }
 }
}

editor-[data-drop-target] :is(editor-view, crumbs-)::after {
 content: "";
 position: absolute;
 top: 0;
 bottom: 0;
 left: 0;
 right: 0;
 background: var(--bg-light-er);
 opacity: 0.35;
}

crumbs- {
 position: absolute;
 top: var(--item-group-height);
 left: 0;
 right: 0;
 height: var(--crumbs-height);
 display: flex;
 padding: var(--spacing);

 >img {
  margin-right: var(--spacing);
 }
}


.crumbs {
 display: flex;

 a:last-of-type {
  pointer-events: none;
  text-decoration: none;
  color: inherit;
 }

 a:not(:hover) {
  text-decoration: none;
 }

 .crumb-delim {
  display: block;
  transform: translateX(calc(100% / -6)) rotateZ(-45deg) scale(calc(1 / 3));
  box-shadow: 3px 3px 0 0 var(--fg);
  width: 1em;
 }

 >.label {
  color: var(--fg-mode-er);
  margin-right: 1ch;
 }
}


body.light & editor-[data-drop-target] :is(editor-view, crumbs-)::after {
 background: var(--accent-light-er);
}

&:has(#tab-group:empty) editor-view>scroller->scroll-content {
 display: flex;
 flex-flow: column nowrap;
 align-items: center;
 justify-content: center;
 height: 100%;
 color: var(--bg-un-mode);
}

&:has(#tab-group:empty) editor-view>scroller->scroll-content>svg {
 opacity: 50%;
}

&:has(#tab-group:empty) :is(editor-view>scroll-bar, crumbs-) {
 display: none;
}

&:has(#tab-group:empty) editor-view>scroller- {
 margin-right: 0;
 width: 100%;
 transform: unset !important;
 height: 100%;
}

#code-viewer {
 margin: 0;
 padding: 0;
 counter-reset: ln;
 padding-bottom: calc(100vh - var(--item-group-height) - var(--crumbs-height) - var(--task-bar-height) - var(--warning-height) - var(--code-line-height) - var(--title-bar-height));
 font-family: var(--system-ui-mono);
 display: flex;
 flex-direction: column;
 user-select: text;
 -webkit-user-select: text;
 -ms-user-select: text;
 cursor: text;

 .this,
 .reflect {
  color: var(--accent);
 }

 .json-key     { color: #9cdcfe; }
 .json-string  { color: #ce9178; }
 .json-number  { color: #b5cea8; }
 .json-boolean { color: #569cd6; }
 .json-null    { color: #569cd6; font-style: italic; }
}

#code-viewer .code-line {
 display: block;
 position: relative;
 padding-left: 5em;
 margin: 0;
}

#code-viewer code {
 white-space: pre-wrap;
 hyphens: none;
 overflow-wrap: anywhere;
}

#code-viewer .line-number {
 display: block;
 position: absolute;
 top: 0;
 bottom: 0;
 left: 0;
 width: 5em;
 padding: 0 1em;
 text-align: right;
 color: var(--bg-un-mode);
 pointer-events: none;
 user-select: none;
 -webkit-user-select: none;
 -ms-user-select: none;
}
/* 
#description {
 white-space: pre-wrap;
 margin: 0;
} */

/* #description[disabled] {
 display: none;
} */

editor-view>scroller- {
 background: var(--bg-mode-est);
 height: 100%;
}

editor-view>scroller->scroll-content :is(h1, h2, h3, summary) {
 margin: 0;
}

#info-schematic a:not(:hover) {
 text-decoration: none;
}

.info-section>section:not([disabled])> :is(pre, p) {
 overflow: hidden;
}

:is(#info-state, #info-state-space)>section[disabled]>:not(.disabled-message),
:is(#info-state, #info-state-space)>section:not([disabled])>.disabled-message {
 display: none;
}

/* Hide issues for now. */
#info-issues {
 display: none;
}

body.nostalgic & h3::after {
 content: ":";
}

body.modern & editor-view {
 box-shadow:
  inset -2px 0 0 -1px var(--bg-un-mode);
}

body.modern.light & :is(editor-view, crumbs-) {
 background-color: var(--bg-light-est);
}

body.modern.dark & :is(editor-view, crumbs-) {
 background-color: var(--bg-mode);
}

@container editor-view (width > 350px) {
 body.modern & #info-state-space>section:not([disabled])>:is(p, h3) {
  display: inline-block;
 }

 body.modern & #info-state-space>section:not([disabled])>:is(p, math) {
  float: right;
  margin: 0;
 }
}

body.modern &:has(#tab-group:empty) editor-view {
 top: 0;
}

body.modern & .info-section {
 padding: 0;
 border-radius: 3px;
 /* display: contents; */
}

body.modern & .info-section>summary {
 padding: calc(var(--spacing) / 2);
 margin: 0;
 box-shadow:
  inset 0 -1px 0 0 var(--bg-dark);
 /* display: none; */
}

body.modern & .info-section>.info-body {
 margin: 0;
 padding: 0;
}

:is(#info-state-space, #info-state)>.info-body {
 padding: var(--spacing);
 flex-flow: column;
 gap: var(--spacing);
}

body.modern & .info-section>summary {
 cursor: pointer;
 font-weight: bold;
}

body.modern & [disabled] {
 color: var(--fg-mode-er);
}

/*.info-section:has(>section[disabled]),
.info-section:has(>section:empty) {
 display: none;
}*/

body.modern & .info-section:has(>section[disabled])>summary {
 background-color: var(--bg-light);
}

body.nostalgic & editor- {
 left: calc(6px + var(--sidebar-width));
 top: 12px;
 right: 6px;
 bottom: 6px;
}

body.nostalgic & editor-::before {
 box-shadow: var(--deep-inset);
 position: absolute;
 top: calc(var(--item-group-height) - 2px + var(--crumbs-height) + 2px);
 right: -2px;
 left: -2px;
 bottom: -2px;
}

body.nostalgic & editor-::after {
 content: "";
 position: absolute;
 box-shadow: var(--outset);
 top: calc(var(--item-group-height) - 6px);
 height: calc(var(--crumbs-height) + var(--spacing) / 2 + 2px);
 left: 0;
 right: 0;
 pointer-events: none;
}

body.nostalgic & #info-state-space>section>math {
 text-align: right;
 margin: calc(.5 * var(--spacing));
 width: min-content;
 justify-self: end;
}

@container editor-view (width > 350px) {
 #info-state-space>section {
  display: grid;
  grid-template-columns: max-content 1fr;
 }

 body.nostalgic & #info-state-space>section>h3 {
  align-self: center;
  margin-right: 1ch;
 }
}

body.nostalgic & editor-view {
 top: calc(var(--item-group-height) + var(--crumbs-height) + 2px);
}

body.nostalgic & editor-view:not(:has(#code-viewer)) {
 background-color: var(--bg);
}

body.nostalgic & editor-:has(#tab-group:empty) editor-view {
 top: 0;
}

body.nostalgic & editor-:has(#tab-group:empty)::before {
 content: unset;
}

body.nostalgic & editor-:has(#tab-group:empty)::after {
 top: -8px;
}

body.nostalgic & crumbs- {
 top: calc(var(--item-group-height) - 2px);
 left: -2px;
 right: -2px;
}

body.nostalgic & #code-viewer {
 padding-bottom: calc(100vh - var(--item-group-height) - var(--crumbs-height) - var(--task-bar-height) - var(--warning-height) - var(--title-bar-height) - var(--code-line-height) - 24px);
}
/* 
body.nostalgic & #description {
 margin: 0;
} */

body.nostalgic & .info-section {
 position: relative;
 box-shadow: var(--deep-outset);
}

body.nostalgic & .info-section>summary {
 font-weight: 400;
 line-height: var(--item-line-height);
 margin: 0;
 padding: calc(var(--spacing) / 3);
 font-size: var(--default-font-size);
 pointer-events: all;
}

body.nostalgic & h3 {
 font-size: inherit;
 font-weight: inherit;
}

body.nostalgic & .info-section>section:not([disabled])> :is(pre, p) {
 box-shadow: var(--deep-inset);
 padding: 5px 4px 9px 4px;
 background: white;
 margin: 4px 0;
 white-space: pre;
 word-wrap: none;
}

body.nostalgic & .info-section>section:not([disabled])> :is(pre, p):focus {
 user-select: text;
}

body.dark.nostalgic & .info-section>section:not([disabled])> :is(pre, p) {
 background: transparent;
}

${thisKirejiEditor.tabGroup["domain.css"]}`