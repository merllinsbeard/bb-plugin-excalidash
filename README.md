# bb-plugin-excalidash

Boards from your self-hosted [ExcaliDash](https://github.com/zimengxiong/excalidash) server inside `bb`. Boards stay only in ExcaliDash; the plugin stores nothing.

- **ExcaliDash** in the sidebar: the ExcaliDash app itself (collections, search, history, editor). `/plugins/excalidash/boards/editor/<id>` opens one board.
- **ExcaliDash** in a thread's right panel (New tab → Actions): the same app beside the conversation.
- **`@` in the composer**: pick a board; at send time the agent gets its id, link, frames with their texts, and editing commands.
- **Reply card**: an agent reply with `::excalidash{board="<id>" title="…"}` renders a card that opens the board beside the thread.

## Install

```sh
bb plugin install git:https://github.com/merllinsbeard/bb-plugin-excalidash.git --yes
bb plugin config excalidash set url "https://your-excalidash-host:9450"
```

If your ExcaliDash server has authentication enabled, set a read-access API key (`exd_…`):

```sh
bb plugin config excalidash set apiKey "exd_..."
```

## How it works

The panels embed ExcaliDash in an iframe. ExcaliDash's sign-in cookies are `SameSite=Lax`, so the frame stays signed in only when it is the same site as the bb page: the same host name (for example, the same Tailscale hostname on a different port) or the same parent domain (`bb.example.com` and `draw.example.com`).

When bb opens on several domains, list ExcaliDash's address for each; the panel picks the one that matches the page and falls back to `url`:

```sh
bb plugin config excalidash set frameUrls "https://draw.example.com"
```

Add each such address to ExcaliDash's `FRONTEND_URL` as well.

## Develop

```sh
npm install
npm run typecheck
node --test --experimental-strip-types test/offline.test.ts
bb plugin build .
bb plugin install . --yes
```

## License

MIT
