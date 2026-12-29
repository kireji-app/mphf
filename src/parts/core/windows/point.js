Pointer.handle({
 click() {
  const window = Windows.instances[INSTANCE_INDEX]
  if (_.openTask === window.domain) {
   const focusElement = Q(`body>:not(task-bar):focus-within, body>task-bar>button.task.pressed:focus`)
   if (focusElement && Theme && Theme.arm === Theme.nostalgic)
    _.gotoDomain("desktop.parts")
   else TARGET_ELEMENT.focus()
  } else _.gotoDomain(window.domain.hostname)
 },
 POINTER_EVENT,
 TARGET_ELEMENT
})