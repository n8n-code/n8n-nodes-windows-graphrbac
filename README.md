# @n8n-dev/n8n-nodes-windows-graphrbac

![windows-graphrbac Banner](banner.svg)

[![npm version](https://img.shields.io/npm/v/@n8n-dev/n8n-nodes-windows-graphrbac.svg)](https://www.npmjs.com/package/@n8n-dev/n8n-nodes-windows-graphrbac)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

---

**Stop writing windows-graphrbac API integrations by hand.**

Every time you connect n8n to windows-graphrbac, you waste hours mapping endpoints, defining parameters, and debugging schemas. You copy-paste from docs, fix edge cases, and pray nothing breaks.

**What if connecting n8n to windows-graphrbac took 5 minutes, not half a day?**

This node gives you **22+ resources** out of the box: **Application**, **Application Owners**, **Application Key Credentials**, **Application Password Credentials**, **Deleted Applications**, and 17 more: with full CRUD operations, typed parameters, and zero manual configuration.

---

## What You Get

- **Zero boilerplate**: Resources, operations, and fields are pre-configured and ready to use
- **Full CRUD**: Create, read, update, and delete support where the API allows it
- **Typed parameters**: No more guessing field types
- **Built-in auth**: API key authentication, ready to go
- **Declarative**: Native n8n performance, no custom execute() overhead

---

## Install

```bash
npm install @n8n-dev/n8n-nodes-windows-graphrbac
```

**Or in n8n:**
1. **Settings → Community Nodes → Install**
2. Search: `@n8n-dev/n8n-nodes-windows-graphrbac`
3. Click **Install**

---

## Quick Start

1. Install the node (above)
2. Add credentials: **windows-graphrbac API** → paste your API key
3. Drag the **windows-graphrbac** node into your workflow
4. Pick a resource → pick an operation → done.

That's it. No configuration files. No code. It just works.

---

## Resources

| Resource | Operations |
|----------|------------|
| Application | Get applications list, Post applications create, Delete applications delete, Get applications get, Patch applications patch, Deleted applications hard delete |
| Application Owners | Post applications add owner, Delete applications remove owner, Get directory objects that are owners of the application |
| Application Key Credentials | Get applications list key credentials, Patch applications update key credentials |
| Application Password Credentials | Get applications list password credentials, Patch applications update password credentials |
| Deleted Applications | Get deleted applications list, Post deleted applications restore |
| Domain | Get domains list, Get domains get |
| Objects | Post objects get objects by object ids |
| Group | Get groups list, Post groups create, Post groups add member, Delete groups remove member, Delete groups delete, Get groups get, Post groups get member groups, Get groups get group members, Post groups is member of |
| Groups Owners | Post groups add owner, Delete groups remove owner |
| Group Owners | Get directory objects that are owners of the group |
| Signed In User | Get signed in user get, Get signed in user list owned objects |
| O Auth 2 Permission Grant List | Get o auth 2 permission grant list |
| O Auth 2 Permission Grant Create | Post o auth 2 permission grant create |
| O Auth 2 Permission Grant Delete | Delete o auth 2 permission grant delete |
| Service Principal | Get service principals list, Post service principals create, Delete service principals delete, Get service principals get, Patch service principals update |
| Service Principal Owners | Post service principals add owner, Delete service principals remove owner, Get directory objects that are owners of this service principal |
| Service Principal App Role Assigned To | Get principals users groups and service principals that are assigned to this service principal |
| Service Principal App Role Assignments | Get applications that the service principal is assigned to |
| Service Principal Key Credentials | Get service principals list key credentials, Patch service principals update key credentials |
| Service Principal Password Credentials | Get service principals list password credentials, Patch service principals update password credentials |
| Service Principals By App Id | Get applications get service principals id by app id |
| User | Get users list, Post users create, Post users get member groups, Delete users delete, Get users get, Patch users update |

---

## Why This Node?

**Without this node:**
- Hours of manual API integration
- Copy-pasting from windows-graphrbac docs
- Debugging auth, pagination, error handling
- Maintaining your own client code

**With this node:**
- Install → configure → use. 5 minutes.
- Auto-generated from the official windows-graphrbac OpenAPI spec
- Always up to date when the API changes
- Native n8n performance

---

## Auto-Generated
This node was auto-generated from the official **windows-graphrbac** OpenAPI specification using
[@n8n-dev/n8n-openapi-node-ultimate](https://github.com/kelvinzer0/n8n-openapi-node-ultimate),
then validated against the live API so you get accurate types and real parameters, not guesswork.

When the windows-graphrbac API updates, this node updates too.

---

## Support This Project

If this node saved you hours of work, consider supporting continued development, new APIs, better error handling, and faster updates.

[![Keep It Moving.](https://crypto-donate.insidexofficial.workers.dev/eyJ0aXRsZSI6IktlZXAgSXQgTW92aW5nIiwiZGVzYyI6Ik9uZSBkZXZlbG9wZXIgYnVpbHQgYSB0b29sIHRoYXQgYXV0by1nZW5lcmF0ZXNcbm44biBub2RlcyBmcm9tIGFueSBPcGVuQVBJIHNwZWMuXG5cbllvdXIgZG9uYXRpb24gZnVuZHMgbmV3IGZlYXR1cmVzLCBtb3JlIEFQSSBzdXBwb3J0LFxuYW5kIGJldHRlciB0b29saW5nIGZvciBldmVyeSBkZXZlbG9wZXIgYWZ0ZXIgeW91LiIsInRhcmdldCI6NTAwMCwiYWRkcmVzc2VzIjp7ImV0aGVyZXVtIjoiMHhmMDU1NWQ0MGRiRkI0ZTNCZjA3MDQ0MjgyQjc4RjJmRTFmNTFFZjcyIiwic29sYW5hIjoiNlpEVk5BYmpZZExEcXo4cGt3VUNHYllaNVV3QlFranB0QzU1Wk5vTFcybVUifSwiZGlzY29yZCI6Imh0dHBzOi8vZGlzY29yZC5nZy9wdERaOGU0aDkzIn0/badge)](https://n8n-code.github.io/membership/#/eyJ0aXRsZSI6IktlZXAgSXQgTW92aW5nIiwiZGVzYyI6Ik9uZSBkZXZlbG9wZXIgYnVpbHQgYSB0b29sIHRoYXQgYXV0by1nZW5lcmF0ZXNcbm44biBub2RlcyBmcm9tIGFueSBPcGVuQVBJIHNwZWMuXG5cbllvdXIgZG9uYXRpb24gZnVuZHMgbmV3IGZlYXR1cmVzLCBtb3JlIEFQSSBzdXBwb3J0LFxuYW5kIGJldHRlciB0b29saW5nIGZvciBldmVyeSBkZXZlbG9wZXIgYWZ0ZXIgeW91LiIsInRhcmdldCI6NTAwMCwiYWRkcmVzc2VzIjp7ImV0aGVyZXVtIjoiMHhmMDU1NWQ0MGRiRkI0ZTNCZjA3MDQ0MjgyQjc4RjJmRTFmNTFFZjcyIiwic29sYW5hIjoiNlpEVk5BYmpZZExEcXo4cGt3VUNHYllaNVV3QlFranB0QzU1Wk5vTFcybVUifSwiZGlzY29yZCI6Imh0dHBzOi8vZGlzY29yZC5nZy9wdERaOGU0aDkzIn0)

---

## License

MIT © [kelvinzer0](https://github.com/n8n-code)
