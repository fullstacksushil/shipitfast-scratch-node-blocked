# shipitfast-scratch-node-blocked

A test target for shipitfast's Readiness check. It is the same minimal Node
project as `shipitfast-scratch-node`, but its committed `.npmrc` and its
lockfile point at the public npm mirror `registry.yarnpkg.com` instead of
`registry.npmjs.org`. It installs, builds and tests with an open network. In
the Readiness check that host is not on the egress allow-list, so `npm ci`
fails. It has no `.shipitfast/policy.yml`. Expected result: `needs_readiness`,
with the install item failed on `registry.yarnpkg.com`.
