import { createAuthClient as createAuthClientVue } from "better-auth/vue"
import { createAuthClient as createAuthClientReact } from "better-auth/react"
import { genericOAuthClient, adminClient } from "better-auth/client/plugins"

const plugins = [
  genericOAuthClient(),
  adminClient()
]

export const authClientVue = createAuthClientVue({
  plugins
})

export const authClientReact = createAuthClientReact({
  plugins
})
