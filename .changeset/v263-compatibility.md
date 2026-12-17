---
"systemd-ts": major
---

Add systemd v263 compatibility with the `Tags=` unit directive, the `IOUringFilter=` service directive, and the new `tty-graceful`, `broker`, and `broker-log` standard I/O modes. The major release follows the package's upstream systemd version alignment.

```ts
import { SystemdService } from "systemd-ts";

const service = new SystemdService({
  name: `worker`,
  unit: {
    // New in systemd v263:
    Tags: [`company.role=worker`, `company.batch`],
  },
  service: {
    ExecStart: `/usr/bin/worker`,
    // New in systemd v263:
    IOUringFilter: `~uring_cmd uring_cmd128`,
    StandardInput: `tty-graceful`,
  },
});
```

Document systemd v263 behavior changes that can affect existing units. With `ProtectSystem=strict`, the host's `/run/` is now read-only even when `MountAPIVFS=` is in effect, so services that write there need `RuntimeDirectory=` or `ReadWritePaths=`. `RestrictNamespaces=` now blocks `fsmount()` unless `mnt` is allowed, credential conditions also search the credential stores, `ConditionPathIsEncrypted=` no longer accepts dm-verity or dm-integrity devices, and `file:`, `append:`, and `truncate:` paths refuse dangling symbolic links. `Systemctl.isEnabled()` can now report vendor-enabled units as `enabled`, and `Systemctl.disable()` turns them off.
