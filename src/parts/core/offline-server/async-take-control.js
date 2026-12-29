await logScope(1, 'Ensuring ServiceWorker Controller', async log => {

 if (!OfflineServer.registration) {

  log("Acquiring Registration.")

  const registration = await navigator.serviceWorker.getRegistration()

  define(OfflineServer, {
   registration: { value: registration },
  })

  if (!OfflineServer.registration.active)
   throw __error('Unexpected lack of existing service worker registration while installing offline server facet in client.')

  define(OfflineServer, {
   controller: { value: navigator.serviceWorker.controller }
  })

  navigator.serviceWorker.oncontrollerchange = () => {
   if (Client.hydrated && ResetState.model)
    // Factory Reset.
    location.assign(location.origin + _.scope)
   else
    // Attempt to use current scope.
    // TODO: Generalize the server JSON-based software update data transfer to support an offline service worker hand-off.
    location.reload()
  }
 }

 OfflineServer.registration.onupdatefound = () => {
  const target = OfflineServer.registration.installing || OfflineServer.registration.waiting
  target.postMessage({ code: "activate" })
 }

 if (config.debug)
  addEventListener("focus", () => {
   log("Checking for ServiceWorker updates.")
   OfflineServer.registration.update().catch(registrationError => warn(registrationError))
  })
})