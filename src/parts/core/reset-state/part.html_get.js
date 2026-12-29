return /*html*/`<span ${ResetState.pointAttr()} id="reset-state-control" tabIndex=0 data-state="${ResetState.stateData}" class="toggle-control">
 <span class="label">${ResetState.title[0] + ResetState.title.slice(1).toLocaleLowerCase()}:</span><flex-spacer></flex-spacer>
 <span class="base"><span class="handle"></span></span>
</span>`