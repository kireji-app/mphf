return /* css */`

body.modern {
 --item-group-height: calc(var(--item-line-height) + var(--spacing) / 1.5);
 --item-line-height: 26px;
 --crumbs-height: calc((var(--spacing) * 2) + 48px);
 --item-icon-size: 20px;
}

body.nostalgic {
 --item-group-height: calc(var(--item-line-height) + 2px);
 --item-line-height: 20px;
 --crumbs-height: 20px;
 --item-icon-size: 16px;
}

#kireji_app {
 font: inherit;
 --tool-bar-width: calc(var(--item-icon-size) + (1.75 * var(--spacing)));
 --sidebar-width: var(--tool-bar-width);
 overscroll-behavior: none;

 ${KirejiToolBar["domain.css"]}

 ${KirejiSidebar["domain.css"]}

 ${KirejiApp.editor["domain.css"]}
}`