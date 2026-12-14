# Public assets

Assets are organised by design direction so a page cannot accidentally pull in
imagery from another system. The shared folder is reserved for assets that are
truly direction-neutral (for example, a neutral fallback image or a favicon).

```
public/
└─ images/
   ├─ shared/          # direction-neutral assets
   ├─ noir/            # NOIR imagery only
   ├─ heritage/        # HERITAGE imagery only
   └─ evolution/       # E-VOLUTION imagery only
```

## Naming convention

```
<variant>/<subject>-<descriptor>-<orientation>.<ext>
```

Examples:

```
noir/911-gt3-rs-three-quarter-dark.webp
heritage/911-gt3-rs-race-programme-cover-portrait.webp
evolution/911-gt3-rs-aero-detail-landscape.avif
```

Rules:

- Lowercase, hyphen-separated, no spaces, no version suffixes.
- Describe the content, not the file size.
- Prefer AVIF or WebP with a JPEG/PNG fallback only when required.
- Keep hero images at 2560px wide or less; keep card images at 1200px or less.
- Never commit unlicensed Porsche photography, logos or trademarks. Confirm
  usage rights before adding any brand asset.
- Always provide meaningful `alt` text in the component; do not encode alt text
  in the file name.
- Decorative images use `alt=""` and must not carry information.

## Current status

The folders are intentionally empty. Placeholder images are not included in the
foundation stage, and no landing pages consume these assets yet.
