# Changelog

## [5.0.5](https://github.com/diplodoc-platform/transform/compare/v5.0.4...v5.0.5) (2026-12-23)


### Bug Fixes

* **frontmatter:** preserve emphasized Markdown between thematic breaks ([5954134](https://github.com/diplodoc-platform/transform/commit/595413458c29054b10e53e72ce94292eeef2d169))
* **frontmatter:** recognize YAML mappings independently of Markdown syntax ([c815eb3](https://github.com/diplodoc-platform/transform/commit/c815eb392383ea01293b1c2f04456e7f9cafae9e))
* **frontmatter:** report likely YAML errors at info level ([03e40dc](https://github.com/diplodoc-platform/transform/commit/03e40dc80fb7acad432e17a9199ca93ee16ab211))
* **frontmatter:** require standalone delimiters in bundled Liquid ([d09a317](https://github.com/diplodoc-platform/transform/commit/d09a317c6af1e2a9b0ac4a6e6ac7c5e5ed4c7764))

## [5.0.4](https://github.com/diplodoc-platform/transform/compare/v5.0.3...v5.0.4) (2026-12-21)


### Bug Fixes

* ignore a leading UTF-8 BOM in Markdown files ([8a48405](https://github.com/diplodoc-platform/transform/commit/8a484059546907754053cac56e11b04ef78afb2a))
* **migrations:** ignore source markup on note and tab openers ([#1252](https://github.com/diplodoc-platform/transform/issues/1252)) ([f31ec09](https://github.com/diplodoc-platform/transform/commit/f31ec09ef3f2fd628fabba131961ca00ad9ac15a))

## [5.0.3](https://github.com/diplodoc-platform/transform/compare/v5.0.2...v5.0.3) (2026-12-17)


### Bug Fixes

* **playground:** migrate to UIKit v8 ([#1256](https://github.com/diplodoc-platform/transform/issues/1256)) ([40bf0ea](https://github.com/diplodoc-platform/transform/commit/40bf0ea0ac4e2b29c45a74c22c38e5b89533d927))

## [5.0.2](https://github.com/diplodoc-platform/transform/compare/v5.0.1...v5.0.2) (2026-12-15)


### Bug Fixes

* **runtime:** preserve selected radio tabs when restoring a page ([33c15f0](https://github.com/diplodoc-platform/transform/commit/33c15f0b239669fc963e44b5dbb0440c2d8b2f9a))

## [5.0.1](https://github.com/diplodoc-platform/transform/compare/v5.0.0...v5.0.1) (2026-12-09)


### Bug Fixes

* **anchors:** preserve heading text when removing explicit IDs ([#1244](https://github.com/diplodoc-platform/transform/issues/1244)) ([3e37d82](https://github.com/diplodoc-platform/transform/commit/3e37d82e8aa2a1a91bf0f30b01bf7171ca57ddab))
* **code:** avoid bundling a second Markdown-it parser ([#1234](https://github.com/diplodoc-platform/transform/issues/1234)) ([e0bd62b](https://github.com/diplodoc-platform/transform/commit/e0bd62bfccc32711100d89b9f1f59b3b16b15941))
* explain how to migrate legacy image sizes ([ca8f8a0](https://github.com/diplodoc-platform/transform/commit/ca8f8a06138b3abc9d3af6df0eec331edec47fba))
* **playground:** render Markdown from Transform 5 tokens ([410e620](https://github.com/diplodoc-platform/transform/commit/410e62024fd31dd303b58d0540b152c58d0444d2))
* **portable:** render unexpanded includes as Markdown ([#1242](https://github.com/diplodoc-platform/transform/issues/1242)) ([a270570](https://github.com/diplodoc-platform/transform/commit/a27057076e73785fa984196bafedecf2a983c182))
* **sanitize:** support browser builds without Node.js polyfills ([#1235](https://github.com/diplodoc-platform/transform/issues/1235)) ([2604755](https://github.com/diplodoc-platform/transform/commit/260475501021f7b2bc1b06d6148d96e334f2f057))
* **styles:** exclude notes from the yfm-only stylesheet ([#1247](https://github.com/diplodoc-platform/transform/issues/1247)) ([66f150f](https://github.com/diplodoc-platform/transform/commit/66f150fa259833185cc97ef72ec21507afa228c3))
* **table:** render multiline row attributes ([99608aa](https://github.com/diplodoc-platform/transform/commit/99608aa476a5695848f95f3cb4d24167c544e93c))
* **transform:** preserve include CSP and validate token subsets in linear time ([df58885](https://github.com/diplodoc-platform/transform/commit/df58885251f745f2bed8a9333dd4f40c1dd1a77d))

## [5.0.0](https://github.com/diplodoc-platform/transform/compare/v4.79.0...v5.0.0) (2026-11-26)


### ⚠ BREAKING CHANGES

* **transform:** Transform requires Node.js 24 and Markdown-it 15.

### Features

* **transform:** release Transform 5 ([c556492](https://github.com/diplodoc-platform/transform/commit/c5564925afb079b0918fdee493dfc63bd01a197f))

## [4.79.0](https://github.com/diplodoc-platform/transform/compare/v4.78.15...v4.79.0) (2026-11-26)


### Features

* **table:** add independent cell alignment ([318a208](https://github.com/diplodoc-platform/transform/commit/318a208c507c6006036f07b3a0c17f5239564053))
* **table:** make border radius and cell padding configurable ([9803d7b](https://github.com/diplodoc-platform/transform/commit/9803d7bae2bfda89ac7834bcfe4615744730e844))


### Bug Fixes

* **table:** skip invalid cell alignment values ([37d4f2f](https://github.com/diplodoc-platform/transform/commit/37d4f2f03095cd0aee04294434107551542583fa))

## [4.78.15](https://github.com/diplodoc-platform/transform/compare/v4.78.14...v4.78.15) (2026-11-23)


### Bug Fixes

* **deps:** Update @diplodoc/file-extension@0.2.8 ([d586817](https://github.com/diplodoc-platform/transform/commit/d586817ec6e6accda3671dac4aef1fa81abd3f66))
* verify lockfile workflow behavior across scaffold versions ([d9fc336](https://github.com/diplodoc-platform/transform/commit/d9fc336ee285865f6e10b6d7ce28dbf9513b0a98))

## [4.78.14](https://github.com/diplodoc-platform/transform/compare/v4.78.13...v4.78.14) (2026-11-16)


### Bug Fixes

* **ci:** keep Playwright on its supported Ubuntu runner ([dd3b223](https://github.com/diplodoc-platform/transform/commit/dd3b223b29cbb60ab8f62d8df2390bf78926d117))
* preserve passive HTML embeds through sanitization ([7a4f417](https://github.com/diplodoc-platform/transform/commit/7a4f4178063424fd7a08bd77482b3ca1215d9632))

## [4.78.13](https://github.com/diplodoc-platform/transform/compare/v4.78.12...v4.78.13) (2026-11-09)


### Bug Fixes

* **deps:** align patched transitive dependencies and pin policy ([de15b42](https://github.com/diplodoc-platform/transform/commit/de15b42d478aa0b5cba5af6c1c1e13547d69615b))
* **deps:** pin a consistent runtime baseline for candidate train ([7499f26](https://github.com/diplodoc-platform/transform/commit/7499f26474ce11a17762b6332f0f4d6d846038b0))

## [4.78.12](https://github.com/diplodoc-platform/transform/compare/v4.78.11...v4.78.12) (2026-10-28)


### Bug Fixes

* **deps:** Update @diplodoc/cut-extension@1.1.7, @diplodoc/file-extension@0.2.6, @diplodoc/utils@2.3.6 ([37923bf](https://github.com/diplodoc-platform/transform/commit/37923bfdeada11d1307d814cf164f4eb929413e4))
* render wide-mode titles as plain text ([c4ba314](https://github.com/diplodoc-platform/transform/commit/c4ba31468acf7229deef0fb64846eed00b0730a5))

## [4.78.11](https://github.com/diplodoc-platform/transform/compare/v4.78.10...v4.78.11) (2026-10-26)


### Bug Fixes

* **playground:** deduplicate term runtime (DOCSTOOLS-7001) ([#1117](https://github.com/diplodoc-platform/transform/issues/1117)) ([2c2b667](https://github.com/diplodoc-platform/transform/commit/2c2b667810765ab68feeb1be0099fac3e87be818))

## [4.78.10](https://github.com/diplodoc-platform/transform/compare/v4.78.9...v4.78.10) (2026-10-26)


### Bug Fixes

* **playground:** refresh editors and YFM support (DOCSTOOLS-6343) ([#1113](https://github.com/diplodoc-platform/transform/issues/1113)) ([2e5bdc4](https://github.com/diplodoc-platform/transform/commit/2e5bdc4ad281048cb4a7ae7e25ba4a920caaf970))

## [4.78.9](https://github.com/diplodoc-platform/transform/compare/v4.78.8...v4.78.9) (2026-10-16)


### Bug Fixes

* **svg:** size SAX buffers per document ([f4e28c0](https://github.com/diplodoc-platform/transform/commit/f4e28c0742a2b61ebecdb2a3dfede6ac117c360f))

## [4.78.8](https://github.com/diplodoc-platform/transform/compare/v4.78.7...v4.78.8) (2026-10-16)


### Bug Fixes

* **svg:** centralize fallback and forward the caller logger ([dc3f7e2](https://github.com/diplodoc-platform/transform/commit/dc3f7e25594fc0cf59c0b66c92f7da03bfed0ae8))
* **svg:** isolate patched parser dependencies in the build ([28ad5d9](https://github.com/diplodoc-platform/transform/commit/28ad5d99e7501bd019a16e36bb0a200fc379fcff))
* **svg:** make entity limit opt-in through config ([01ff0f0](https://github.com/diplodoc-platform/transform/commit/01ff0f0989c0bb6e96fe3ca096f98200a49a685a))
* **svg:** preserve images when the entity limit is reached ([7b092ab](https://github.com/diplodoc-platform/transform/commit/7b092ab9818513ca741462f3db35db2f01460432))
* **svg:** upgrade SVGO with bundled entity-limit patch ([bd4666c](https://github.com/diplodoc-platform/transform/commit/bd4666cbf1d90f52a3913676959066a3147fce24))

## [4.78.7](https://github.com/diplodoc-platform/transform/compare/v4.78.6...v4.78.7) (2026-10-14)


### Bug Fixes

* update sanitize-html to 2.18.0 ([39330c0](https://github.com/diplodoc-platform/transform/commit/39330c0557c895940c338c92cdb50eb8aeba68df))

## [4.78.6](https://github.com/diplodoc-platform/transform/compare/v4.78.5...v4.78.6) (2026-10-14)


### Bug Fixes

* fall back for empty heading IDs; multi-word IDs use first word ([0063bed](https://github.com/diplodoc-platform/transform/commit/0063bed481ada1eba920867114b518c057a4b0d3))
* preserve boolean attributes and narrow the empty heading ID warning ([c268281](https://github.com/diplodoc-platform/transform/commit/c268281a8aa3fabcf36711249d7b0656f22cd372))
* preserve heading attributes and anchor URLs ([8cd76e1](https://github.com/diplodoc-platform/transform/commit/8cd76e1e76946530f2bf084d0cf0b7c1e80f5c0c))
* restrict empty heading ID warnings to terminal attributes ([793191e](https://github.com/diplodoc-platform/transform/commit/793191e968826057a758b517cf2494ceb99fc5bf))

## [4.78.5](https://github.com/diplodoc-platform/transform/compare/v4.78.4...v4.78.5) (2026-10-12)


### Bug Fixes

* preserve literal backslashes in markdown attributes ([9607222](https://github.com/diplodoc-platform/transform/commit/9607222a63aa866c8877b04f6d327fff8d829132))
* preserve SVG sanitizer compatibility across parser versions ([bd16efe](https://github.com/diplodoc-platform/transform/commit/bd16efe81ed70213724cf27973ac71cd0e57da3c))

## [4.78.4](https://github.com/diplodoc-platform/transform/compare/v4.78.3...v4.78.4) (2026-10-07)


### Bug Fixes

* escape term key and restore split placeholders in code blocks DOCSTOOLS-6887 ([c3a29ff](https://github.com/diplodoc-platform/transform/commit/c3a29ff12a7c8d25eb8817035c04d8c023eae1f3))
* render terms in code blocks with syntax highlighting DOCSTOOLS-6887 ([41fd657](https://github.com/diplodoc-platform/transform/commit/41fd65710ce2d304c2a77bf354f3d5e5b2bfb227))
* scroll long lines in raw html pre instead of overflowing ([#1077](https://github.com/diplodoc-platform/transform/issues/1077)) ([0d9301a](https://github.com/diplodoc-platform/transform/commit/0d9301ad1807186821600a9e33a53d87a18ee6a2))

## [4.78.3](https://github.com/diplodoc-platform/transform/compare/v4.78.2...v4.78.3) (2026-09-30)


### Bug Fixes

* fixed buttons styles ([#1075](https://github.com/diplodoc-platform/transform/issues/1075)) ([38dc838](https://github.com/diplodoc-platform/transform/commit/38dc838d2e3b6165226f0018f45d5cc680513ce7))

## [4.78.2](https://github.com/diplodoc-platform/transform/compare/v4.78.1...v4.78.2) (2026-09-30)


### Bug Fixes

* match only html whitespace in style end tag check DOCSTOOLS-6626 ([56438d3](https://github.com/diplodoc-platform/transform/commit/56438d3cc72051bca3019e27df05f57de7bfe5c6))
* prevent style tag breakout in sanitizeStyleTags DOCSTOOLS-6626 ([7480af0](https://github.com/diplodoc-platform/transform/commit/7480af08f4346e9a244b660179e52b1539e18eb7))
* require end tag delimiter in style breakout check DOCSTOOLS-6626 ([384f08a](https://github.com/diplodoc-platform/transform/commit/384f08a7ba4a4622fb898639d46f3c09bcffca75))

## [4.78.1](https://github.com/diplodoc-platform/transform/compare/v4.78.0...v4.78.1) (2026-09-30)


### Bug Fixes

* **code:** release focus after clicking code buttons ([#1069](https://github.com/diplodoc-platform/transform/issues/1069)) ([6feb23d](https://github.com/diplodoc-platform/transform/commit/6feb23ded9d6d17a85c25bb4b1b64fc96ea73af2))

## [4.78.0](https://github.com/diplodoc-platform/transform/compare/v4.77.16...v4.78.0) (2026-09-15)


### Features

* add audience visibility blocks DOCSTOOLS-6553 ([dd3356f](https://github.com/diplodoc-platform/transform/commit/dd3356f35fe8e0c3a220ea43f7f206fcbf182b4a))
* use singular visibility audiences ([cc9c8c7](https://github.com/diplodoc-platform/transform/commit/cc9c8c76a2536223538190bf4e95e1e7a652f496))


### Bug Fixes

* align audience filter metadata DOCSTOOLS-6553 ([d62ddee](https://github.com/diplodoc-platform/transform/commit/d62ddee01e1c2eb92d182d4be23b4f4b3cbc1b14))
* align visibility parsing across consumers DOCSTOOLS-6553 ([0e3167d](https://github.com/diplodoc-platform/transform/commit/0e3167daf3252009a2da129358b2d926852785d0))
* detect all visibility directive openers DOCSTOOLS-6553 ([4a83ff6](https://github.com/diplodoc-platform/transform/commit/4a83ff69b17ebe5d3e9c944696ccb8e662b55404))
* simplify audience validation DOCSTOOLS-6553 ([eedf41a](https://github.com/diplodoc-platform/transform/commit/eedf41abe5bcbae4dee95022dcf2e807a753d2a2))
* **transform:** detect spaced visibility directives ([827fc00](https://github.com/diplodoc-platform/transform/commit/827fc002ab39e65d43d1628e7f55aa5228def1af))
* update directive dependency to 0.4.0 ([c9a8b31](https://github.com/diplodoc-platform/transform/commit/c9a8b3144ea0aa1b9b2c902a6192299553bb86c6))

## [4.77.16](https://github.com/diplodoc-platform/transform/compare/v4.77.15...v4.77.16) (2026-09-02)


### Bug Fixes

* **deps:** Update @diplodoc/tabs-extension@3.10.7 ([4c00df8](https://github.com/diplodoc-platform/transform/commit/4c00df8ace8744cf2787e1c19a4a5c2cb5bc30e1))

## [4.77.15](https://github.com/diplodoc-platform/transform/compare/v4.77.14...v4.77.15) (2026-08-27)


### Bug Fixes

* handle inline SVG preamble ([#1044](https://github.com/diplodoc-platform/transform/issues/1044)) ([cd091d5](https://github.com/diplodoc-platform/transform/commit/cd091d5f8c427afe83fd0291364f258ed1714ed4))

## [4.77.14](https://github.com/diplodoc-platform/transform/compare/v4.77.13...v4.77.14) (2026-08-26)


### Bug Fixes

* **yfmlint:** utf16 in headers ([375c968](https://github.com/diplodoc-platform/transform/commit/375c9681769cd4ce9d268185d3938e90cdb349a1))

## [4.77.13](https://github.com/diplodoc-platform/transform/compare/v4.77.12...v4.77.13) (2026-08-21)


### Bug Fixes

* **transform:** preserve strikethrough around auto-linked URLs #DOCSTOOLS-5243 ([aa6e75e](https://github.com/diplodoc-platform/transform/commit/aa6e75ecf488d9da7b1ba93a090683cdbdc95e48))

## [4.77.12](https://github.com/diplodoc-platform/transform/compare/v4.77.11...v4.77.12) (2026-08-10)


### Bug Fixes

* add gallery-id attribute ([1d595ae](https://github.com/diplodoc-platform/transform/commit/1d595ae877ce3695590b162a790498b6ea4c7702))

## [4.77.11](https://github.com/diplodoc-platform/transform/compare/v4.77.10...v4.77.11) (2026-08-07)


### Bug Fixes

* setup for upgrade 5.9.3 DOCSTOOLS-6357 ([cd3aaac](https://github.com/diplodoc-platform/transform/commit/cd3aaaca5d417a3bcc61edec5a2de88ab8ee3c5b))
* Upgrade typescript to 5.9.3 DOCSTOOLS-6357 ([9a50c17](https://github.com/diplodoc-platform/transform/commit/9a50c17d08bf0bf037b194e4a1aa1dee1e633cf7))
* Upgrade typescript to 6.0.3 DOCSTOOLS-6359 ([8a09dde](https://github.com/diplodoc-platform/transform/commit/8a09dde8a8371025fa77db19ddf3cfe69a5e3e66))

## [4.77.10](https://github.com/diplodoc-platform/transform/compare/v4.77.9...v4.77.10) (2026-08-04)


### Bug Fixes

* add gallery-src attr to open img in gallery ([43ad2c9](https://github.com/diplodoc-platform/transform/commit/43ad2c9c0707472138fecc4b347f1094e835e2b7))

## [4.77.9](https://github.com/diplodoc-platform/transform/compare/v4.77.8...v4.77.9) (2026-07-30)


### Bug Fixes

* add gallery attr and filters in image plugin ([4b7e720](https://github.com/diplodoc-platform/transform/commit/4b7e72065c9d0dd9ac2776cadcfc512ae632d118))

## [4.77.8](https://github.com/diplodoc-platform/transform/compare/v4.77.7...v4.77.8) (2026-07-29)


### Bug Fixes

* **deps:** Update @diplodoc/tabs-extension@3.10.5 ([#1027](https://github.com/diplodoc-platform/transform/issues/1027)) ([ecf8718](https://github.com/diplodoc-platform/transform/commit/ecf87184970b982947c9142eed62f1c42d1ae6a0))

## [4.77.7](https://github.com/diplodoc-platform/transform/compare/v4.77.6...v4.77.7) (2026-07-28)


### Bug Fixes

* **deps:** Update @diplodoc/file-extension@0.2.5 ([#1023](https://github.com/diplodoc-platform/transform/issues/1023)) ([7527da5](https://github.com/diplodoc-platform/transform/commit/7527da5b475acb7b5783a2bfd4ae8e6db4517aca))

## [4.77.6](https://github.com/diplodoc-platform/transform/compare/v4.77.5...v4.77.6) (2026-07-27)


### Bug Fixes

* edit button classes setiings ([b8c500a](https://github.com/diplodoc-platform/transform/commit/b8c500a12b1255ec15839a74688a9154a63f9ff2))

## [4.77.5](https://github.com/diplodoc-platform/transform/compare/v4.77.4...v4.77.5) (2026-07-24)


### Bug Fixes

* **deps:** Update @diplodoc/tabs-extension@3.10.4 ([#1012](https://github.com/diplodoc-platform/transform/issues/1012)) ([55303f9](https://github.com/diplodoc-platform/transform/commit/55303f9486fc607fbbbb2ae1bfea563550c3dbe3))

## [4.77.4](https://github.com/diplodoc-platform/transform/compare/v4.77.3...v4.77.4) (2026-07-24)


### Bug Fixes

* **deps:** Update @diplodoc/cut-extension@1.1.6 ([#1004](https://github.com/diplodoc-platform/transform/issues/1004)) ([7ddae3f](https://github.com/diplodoc-platform/transform/commit/7ddae3f47957784a0cd215a32a84f31fc1c90b33))
* **deps:** Update @diplodoc/tabs-extension@3.10.4 ([#1005](https://github.com/diplodoc-platform/transform/issues/1005)) ([fe16e16](https://github.com/diplodoc-platform/transform/commit/fe16e168b82fac73a21a9850d2a96243070e6c2d))

## [4.77.3](https://github.com/diplodoc-platform/transform/compare/v4.77.2...v4.77.3) (2026-07-22)


### Bug Fixes

* **deps:** Update @diplodoc/cut-extension@1.1.5, @diplodoc/tabs-extension@3.10.3, @diplodoc/utils@2.3.5 ([#999](https://github.com/diplodoc-platform/transform/issues/999)) ([7049db3](https://github.com/diplodoc-platform/transform/commit/7049db36515970bffedcc27588cdc0001f03c986))

## [4.77.2](https://github.com/diplodoc-platform/transform/compare/v4.77.1...v4.77.2) (2026-07-20)


### Bug Fixes

* enable styles for warp buttons with wrap class ([47c974f](https://github.com/diplodoc-platform/transform/commit/47c974f1cdff21f0409dafd36d621f68f5e077e9))

## [4.77.1](https://github.com/diplodoc-platform/transform/compare/v4.77.0...v4.77.1) (2026-07-16)


### Bug Fixes

* remove `baseUrl`, use relative imports ([#990](https://github.com/diplodoc-platform/transform/issues/990)) ([0ca6c41](https://github.com/diplodoc-platform/transform/commit/0ca6c41bd1b944352f2215b369a4251b1675712a))
* set terms to off screen when is hidden for exclude from layout height DOCSTOOLS-6267 ([ec8c1d9](https://github.com/diplodoc-platform/transform/commit/ec8c1d97715e0efb31a951ba309a5c62bcde25d6))

## [4.77.0](https://github.com/diplodoc-platform/transform/compare/v4.76.10...v4.77.0) (2026-07-14)


### Features

* **code:** exclude prompt from code block clipboard copy [#2615](https://github.com/diplodoc-platform/transform/issues/2615) ([e63a070](https://github.com/diplodoc-platform/transform/commit/e63a0700a7515735ebc8b63f6acac1755a8e3249))

## [4.76.10](https://github.com/diplodoc-platform/transform/compare/v4.76.9...v4.76.10) (2026-07-14)


### Bug Fixes

* remove node url DOCSTOOLS-6242 ([9201796](https://github.com/diplodoc-platform/transform/commit/9201796c029ec7bf4b4a5fb8b88da0e2f587fe8f))

## [4.76.9](https://github.com/diplodoc-platform/transform/compare/v4.76.8...v4.76.9) (2026-07-10)


### Bug Fixes

* update snapshots ([58c8141](https://github.com/diplodoc-platform/transform/commit/58c8141a5dd63ab4ea3cc1bc6f06c66b4d3b5700))
* updated top position of code floating ([4e17acd](https://github.com/diplodoc-platform/transform/commit/4e17acda4aa7e9267e34be36ff4a8fbc83270df8))

## [4.76.8](https://github.com/diplodoc-platform/transform/compare/v4.76.7...v4.76.8) (2026-07-09)


### Bug Fixes

* disable default active wrap button ([2810b7e](https://github.com/diplodoc-platform/transform/commit/2810b7e214db786bca86452c129f62af88a4cc23))
* update e2e codeblock snapshots ([09e7439](https://github.com/diplodoc-platform/transform/commit/09e7439e3b3afed7725d1cf76df5bc0abdacc651))

## [4.76.7](https://github.com/diplodoc-platform/transform/compare/v4.76.6...v4.76.7) (2026-07-08)


### Bug Fixes

* default enabled line wrapping and support wrap syntax ([28b76c2](https://github.com/diplodoc-platform/transform/commit/28b76c24b561522287eb9539df24cb711d1a8a2e))
* update e2e snapshots ([2ec3c10](https://github.com/diplodoc-platform/transform/commit/2ec3c10efe90b3d93453b181c9d27daa4506156f))

## [4.76.6](https://github.com/diplodoc-platform/transform/compare/v4.76.5...v4.76.6) (2026-07-08)


### Bug Fixes

* **svg:** Add encode "*" in svg ([c3f33c4](https://github.com/diplodoc-platform/transform/commit/c3f33c4bcbd70ac9629a12923049ea33eba8ee3b))
* **svg:** remove xml processing instruction in svg DOCSTOOLS-6054 ([c3f33c4](https://github.com/diplodoc-platform/transform/commit/c3f33c4bcbd70ac9629a12923049ea33eba8ee3b))

## [4.76.5](https://github.com/diplodoc-platform/transform/compare/v4.76.4...v4.76.5) (2026-07-07)


### Bug Fixes

* edit click on codeblock buttons ([5bcb3a1](https://github.com/diplodoc-platform/transform/commit/5bcb3a1d6c94f2bd56cacd2c65215139d1c3c51a))
* update snapshots ([ff4c0f3](https://github.com/diplodoc-platform/transform/commit/ff4c0f383c227b9c02f3fbbb144cd1b5e1b47ea2))

## [4.76.4](https://github.com/diplodoc-platform/transform/compare/v4.76.3...v4.76.4) (2026-07-06)


### Bug Fixes

* add style to code block buttons ([863d07e](https://github.com/diplodoc-platform/transform/commit/863d07efd70e81c614de2a305a6fbd776ded2651))

## [4.76.3](https://github.com/diplodoc-platform/transform/compare/v4.76.2...v4.76.3) (2026-07-06)


### Bug Fixes

* **deps:** Update @diplodoc/tabs-extension@3.10.2 ([#968](https://github.com/diplodoc-platform/transform/issues/968)) ([ede23f5](https://github.com/diplodoc-platform/transform/commit/ede23f5773cfc0a506249b486ffb56d12c6f7903))
* fixed html attrs ([#966](https://github.com/diplodoc-platform/transform/issues/966)) ([de3a8b3](https://github.com/diplodoc-platform/transform/commit/de3a8b3ac7b874bc7cf49c01be042c7ef252522b))

## [4.76.2](https://github.com/diplodoc-platform/transform/compare/v4.76.1...v4.76.2) (2026-06-26)


### Bug Fixes

* enable scroll visibility, add transition in code block ([6068eef](https://github.com/diplodoc-platform/transform/commit/6068eefbe15ee0fa37ec0a4e93373b7851cf068b))

## [4.76.1](https://github.com/diplodoc-platform/transform/compare/v4.76.0...v4.76.1) (2026-06-22)


### Bug Fixes

* fix version svgo 3.3.2 ([5cd7b73](https://github.com/diplodoc-platform/transform/commit/5cd7b73aded046722e0e10f570a5c86edac2d627))

## [4.76.0](https://github.com/diplodoc-platform/transform/compare/v4.75.5...v4.76.0) (2026-06-02)


### Features

* common rules ([73b8f8f](https://github.com/diplodoc-platform/transform/commit/73b8f8f624bed92696bf5465b5010e85cc8c8605))
* cycle info object ([e6a3d7d](https://github.com/diplodoc-platform/transform/commit/e6a3d7d506f6cc264994ebca5993d4b7751a94e3))

## [4.75.5](https://github.com/diplodoc-platform/transform/compare/v4.75.4...v4.75.5) (2026-05-29)


### Bug Fixes

* fixed playwright ([#943](https://github.com/diplodoc-platform/transform/issues/943)) ([ead268e](https://github.com/diplodoc-platform/transform/commit/ead268e7e31ff4176673158dd13c9c42cd7d19a3))

## [4.75.4](https://github.com/diplodoc-platform/transform/compare/v4.75.3...v4.75.4) (2026-05-28)


### Bug Fixes

* **deps:** Update @diplodoc/cut-extension@1.1.3 ([#940](https://github.com/diplodoc-platform/transform/issues/940)) ([4bc6be1](https://github.com/diplodoc-platform/transform/commit/4bc6be10ca2924ff99659b1cf68288dfaa58ba1c))
* **deps:** Update @diplodoc/file-extension@0.2.4 ([#939](https://github.com/diplodoc-platform/transform/issues/939)) ([3a92edc](https://github.com/diplodoc-platform/transform/commit/3a92edc9ec47f11ef3af9dcd71c8d1fa240c12ef))
* **deps:** Update @diplodoc/tabs-extension@3.10.1 ([#938](https://github.com/diplodoc-platform/transform/issues/938)) ([d5411f4](https://github.com/diplodoc-platform/transform/commit/d5411f408e1ab712a462cb90e6aa3f57cf949528))
* **deps:** Update @diplodoc/utils@2.2.3 ([#936](https://github.com/diplodoc-platform/transform/issues/936)) ([a604677](https://github.com/diplodoc-platform/transform/commit/a6046779bb836439b16be8cdf2b2b7baa6767060))

## [4.75.3](https://github.com/diplodoc-platform/transform/compare/v4.75.2...v4.75.3) (2026-05-28)


### Bug Fixes

* **deps:** updated node to 24 ([#933](https://github.com/diplodoc-platform/transform/issues/933)) ([94cc99f](https://github.com/diplodoc-platform/transform/commit/94cc99f857bdbbf7a8c910c337c58efd51f75476))

## [4.75.2](https://github.com/diplodoc-platform/transform/compare/v4.75.1...v4.75.2) (2026-05-14)


### Bug Fixes

* **table:** make log optional in plugin options ([ec21ebe](https://github.com/diplodoc-platform/transform/commit/ec21ebea1b7722aa11e70ec954e4b37b8abd795d))

## [4.75.1](https://github.com/diplodoc-platform/transform/compare/v4.75.0...v4.75.1) (2026-05-13)


### Bug Fixes

* fixed terms in includes ([#923](https://github.com/diplodoc-platform/transform/issues/923)) ([0de5793](https://github.com/diplodoc-platform/transform/commit/0de57938457b6caf197ada0527568f080ae7ad49))

## [4.75.0](https://github.com/diplodoc-platform/transform/compare/v4.74.1...v4.75.0) (2026-05-13)


### Features

* **table:** add align attribute for cells ([71593f1](https://github.com/diplodoc-platform/transform/commit/71593f163568cdf415be9e658430a56c4b58a892))
* **table:** add bg attribute for cells ([#915](https://github.com/diplodoc-platform/transform/issues/915)) ([753cde3](https://github.com/diplodoc-platform/transform/commit/753cde33422bc39bf910e5244275f0d99ed3c687))
* **table:** add header-rows table attribute ([#922](https://github.com/diplodoc-platform/transform/issues/922)) ([01a04d8](https://github.com/diplodoc-platform/transform/commit/01a04d8f86694654b51eddd4a408d3a0c4f1f0a0))
* **table:** implement cell-level attributes syntax ([0d1d4c2](https://github.com/diplodoc-platform/transform/commit/0d1d4c2c7c95cd14843b3d7b0b8026e6f1737e61))
* **table:** implement row-level attributes syntax ([e5d8c0f](https://github.com/diplodoc-platform/transform/commit/e5d8c0f4900e3923d2cded4c54ec2d4df5acace8))
* **table:** implement table-lebel attributes syntax ([8335594](https://github.com/diplodoc-platform/transform/commit/8335594b8cf548fffbe37f0be9804d58bee2189d))


### Bug Fixes

* add assertive ([#921](https://github.com/diplodoc-platform/transform/issues/921)) ([1e3c742](https://github.com/diplodoc-platform/transform/commit/1e3c74235c085f7a69f647fad32eff2e25d551d3))

## [4.74.1](https://github.com/diplodoc-platform/transform/compare/v4.74.0...v4.74.1) (2026-05-04)


### Bug Fixes

* delete attrs ([#918](https://github.com/diplodoc-platform/transform/issues/918)) ([75916f1](https://github.com/diplodoc-platform/transform/commit/75916f1bc8700d7f8ebb374772bebb0158f8ca31))

## [4.74.0](https://github.com/diplodoc-platform/transform/compare/v4.73.3...v4.74.0) (2026-04-24)


### Features

* Use generateID method from utils DOCSTOOLS-5561 ([1a745a9](https://github.com/diplodoc-platform/transform/commit/1a745a9e74a099bfaabbdcf13aef81b67eefe5c1))

## [4.73.3](https://github.com/diplodoc-platform/transform/compare/v4.73.2...v4.73.3) (2026-04-22)


### Bug Fixes

* custom naming and id in anchors DOCSTOOLS-3760 ([30566a0](https://github.com/diplodoc-platform/transform/commit/30566a0dbda5b5495283bcb0f20c34d70df68bb3))
* terms from included not worked DOCSTOOLS-5709 ([e76ddbc](https://github.com/diplodoc-platform/transform/commit/e76ddbc33e945a65d35ced7e01e3b0493c7d8c5f))

## [4.73.2](https://github.com/diplodoc-platform/transform/compare/v4.73.1...v4.73.2) (2026-04-03)


### Bug Fixes

* filter invalid values in style attr ([#904](https://github.com/diplodoc-platform/transform/issues/904)) ([5066b79](https://github.com/diplodoc-platform/transform/commit/5066b79adecf8203c523afd5ee46bb903a071b97))

## [4.73.1](https://github.com/diplodoc-platform/transform/compare/v4.73.0...v4.73.1) (2026-04-02)


### Bug Fixes

* **code:** ensure each line has balanced span tags when adding line numbers ([#897](https://github.com/diplodoc-platform/transform/issues/897)) ([ff104a3](https://github.com/diplodoc-platform/transform/commit/ff104a364a6e5aad46a97d361af8d0176e9d8c91))

## [4.73.0](https://github.com/diplodoc-platform/transform/compare/v4.72.0...v4.73.0) (2026-04-01)


### Features

* add support for css variables inside the style tag ([#898](https://github.com/diplodoc-platform/transform/issues/898)) ([4ffcb30](https://github.com/diplodoc-platform/transform/commit/4ffcb30cac6205616f508a4593c15643863ea928))

## [4.72.0](https://github.com/diplodoc-platform/transform/compare/v4.71.0...v4.72.0) (2026-03-23)


### Features

* Extend termDefinition on any content ([c03651f](https://github.com/diplodoc-platform/transform/commit/c03651f5f9f020cb22693ceae16072fa9b5e44a6))


### Bug Fixes

* add title for svg inlined DOCSTOOLS-5520 ([2d98ac2](https://github.com/diplodoc-platform/transform/commit/2d98ac238f4ae5cbcc81474fd4ba3c17bea8d882))

## [4.71.0](https://github.com/diplodoc-platform/transform/compare/v4.70.4...v4.71.0) (2026-03-20)


### Features

* add anchor link copying to clipboard on click ([b207d85](https://github.com/diplodoc-platform/transform/commit/b207d854ea0c79dd9b21f8dfccbfaa4c504f9248))
* add common tooltip implementation ([5cd2a57](https://github.com/diplodoc-platform/transform/commit/5cd2a57886c2e89d739b9cc2068e7e1c3d0680ab))
* remove old tooltip implementation from inline code ([b173689](https://github.com/diplodoc-platform/transform/commit/b1736896a34674b31bc5290063edc23ea0450946))
* use new tooltip implementation for inline code ([1763a50](https://github.com/diplodoc-platform/transform/commit/1763a503d162c8a6ce03a4abc615be480f9d796a))

## [4.70.4](https://github.com/diplodoc-platform/transform/compare/v4.70.3...v4.70.4) (2026-03-18)


### Bug Fixes

* scrollbars in tables ([c804d48](https://github.com/diplodoc-platform/transform/commit/c804d48cf8318efc1b1f5cb7ca59365680876f26))

## [4.70.3](https://github.com/diplodoc-platform/transform/compare/v4.70.2...v4.70.3) (2026-03-17)


### Bug Fixes

* disable change size of icon 'wide' DOCSTOOLS-5270 ([5367ca2](https://github.com/diplodoc-platform/transform/commit/5367ca226a10022fce7b59d40daf6199f0c64c5a))
* Restoring missing scrolls in modal table DOCSTOOLS-5208 ([bf4584f](https://github.com/diplodoc-platform/transform/commit/bf4584f3148e774e425ac92d6c8063b16557982a))
* show popup in modal tables DOCSTOOLS-5265 ([c091ef1](https://github.com/diplodoc-platform/transform/commit/c091ef137182a28c8219605689cf001e1e05a16d))

## [4.70.2](https://github.com/diplodoc-platform/transform/compare/v4.70.1...v4.70.2) (2026-03-16)


### Bug Fixes

* suppres read term definition on focus term ([3b3ad6f](https://github.com/diplodoc-platform/transform/commit/3b3ad6fb7d9ade57bf27ca991b65c1df6224d525))

## [4.70.1](https://github.com/diplodoc-platform/transform/compare/v4.70.0...v4.70.1) (2026-03-04)


### Bug Fixes

* removed definitions without any reference ([#868](https://github.com/diplodoc-platform/transform/issues/868)) ([f3e4f0a](https://github.com/diplodoc-platform/transform/commit/f3e4f0a9570213cd817f3a6ee4c624b7016302b7))

## [4.70.0](https://github.com/diplodoc-platform/transform/compare/v4.69.3...v4.70.0) (2026-02-20)


### Features

* Accept multi includes in terms DOCSTOOLS-5295 ([5a98956](https://github.com/diplodoc-platform/transform/commit/5a989564ed3d49b70b8b07184212ab4fa92a79ae))


### Bug Fixes

* **code:** correct handle dollar sign in line-numbered code blocks ([#860](https://github.com/diplodoc-platform/transform/issues/860)) ([781317f](https://github.com/diplodoc-platform/transform/commit/781317f776296f729b0ed0a06c66309af077d22f))

## [4.69.3](https://github.com/diplodoc-platform/transform/compare/v4.69.2...v4.69.3) (2026-02-18)


### Bug Fixes

* terms ([84e6435](https://github.com/diplodoc-platform/transform/commit/84e64353ddf8236c49138229579b1f4919c3d60d))

## [4.69.2](https://github.com/diplodoc-platform/transform/compare/v4.69.1...v4.69.2) (2026-02-18)


### Bug Fixes

* improve recognise terms DOCSTOOLS-3563 ([30de0b7](https://github.com/diplodoc-platform/transform/commit/30de0b70f4838ecd1d7ccfb6f2a7511657a962d3))

## [4.69.1](https://github.com/diplodoc-platform/transform/compare/v4.69.0...v4.69.1) (2026-02-17)


### Bug Fixes

* **styles:** fixed code print styles ([#853](https://github.com/diplodoc-platform/transform/issues/853)) ([6a2f9e5](https://github.com/diplodoc-platform/transform/commit/6a2f9e51b97345e705d5b835104b3caabcfad281))

## [4.69.0](https://github.com/diplodoc-platform/transform/compare/v4.68.3...v4.69.0) (2026-02-16)


### Features

* **code:** add floating button to toggle text wrapping within code block ([#837](https://github.com/diplodoc-platform/transform/issues/837)) ([f088ef4](https://github.com/diplodoc-platform/transform/commit/f088ef4befec721a0eed19fccb98bd208b48a259))


### Bug Fixes

* **styles:** make hr height/margins configurable via CSS vars ([#849](https://github.com/diplodoc-platform/transform/issues/849)) ([37c539d](https://github.com/diplodoc-platform/transform/commit/37c539d3dc552c80c423039195a36dc1c8c8249c))
* Update infra to v1.13.2 ([d913886](https://github.com/diplodoc-platform/transform/commit/d913886c497afe8113301614d8e4a0d9453666b0))

## [4.68.3](https://github.com/diplodoc-platform/transform/compare/v4.68.2...v4.68.3) (2026-02-09)


### Bug Fixes

* crushing in backends DOCSTOOLS-4992 ([78ae3b9](https://github.com/diplodoc-platform/transform/commit/78ae3b9778791f4f2fac69cf54db0eae780e88a3))

## [4.68.2](https://github.com/diplodoc-platform/transform/compare/v4.68.1...v4.68.2) (2026-02-04)


### Bug Fixes

* **checkbox:** wrap inline tokens in inline token for checkbox labels ([#834](https://github.com/diplodoc-platform/transform/issues/834)) ([16e952b](https://github.com/diplodoc-platform/transform/commit/16e952bcb07c2c91c58793172e0b4227c91f7c13))

## [4.68.1](https://github.com/diplodoc-platform/transform/compare/v4.68.0...v4.68.1) (2026-02-02)


### Bug Fixes

* fixed code-background ([#830](https://github.com/diplodoc-platform/transform/issues/830)) ([7608274](https://github.com/diplodoc-platform/transform/commit/76082747430cd20fa6388a6e4a1db8d3f604f351))

## [4.68.0](https://github.com/diplodoc-platform/transform/compare/v4.67.0...v4.68.0) (2026-01-28)


### Features

* **styles:** improve checkbox styles ([#827](https://github.com/diplodoc-platform/transform/issues/827)) ([62249c5](https://github.com/diplodoc-platform/transform/commit/62249c5152dadeed8a9a16130284b5311c0bab5d))

## [4.67.0](https://github.com/diplodoc-platform/transform/compare/v4.66.0...v4.67.0) (2026-01-25)


### Features

* add GitHub Pages deployment workflow for playground ([62edae3](https://github.com/diplodoc-platform/transform/commit/62edae30c9689c840d866d38d884bbb13f203750))


### Bug Fixes

* **lint:** resolve linting errors ([e88c983](https://github.com/diplodoc-platform/transform/commit/e88c98354ced3619f4d0d6a4a8f35f7f91da75b7))
* normalize paths for cross-platform compatibility (Windows) ([565ebcb](https://github.com/diplodoc-platform/transform/commit/565ebcb86bc44a73a5236b09c6189a232844d7a2))
* **transform:** add vitest/globals to tsconfig types ([183fa61](https://github.com/diplodoc-platform/transform/commit/183fa61312bf5aa1a3f529d473ec9045d965ca61))

## [4.66.0](https://github.com/diplodoc-platform/transform/compare/v4.65.3...v4.66.0) (2026-01-20)


### Features

* **checkbox:** improve checkboxes parsing ([#818](https://github.com/diplodoc-platform/transform/issues/818)) ([f9edebb](https://github.com/diplodoc-platform/transform/commit/f9edebb2c0057848feed6a9f11375ca89a2abf4c))

## [4.65.3](https://github.com/diplodoc-platform/transform/compare/v4.65.2...v4.65.3) (2025-12-18)


### Bug Fixes

* svg with incorrect parse by md-it from linux ([d8088f4](https://github.com/diplodoc-platform/transform/commit/d8088f493b3cab8fe2a9b554afd61bf824b6af8b))

## [4.65.2](https://github.com/diplodoc-platform/transform/compare/v4.65.1...v4.65.2) (2025-12-15)


### Bug Fixes

* fixed nested elements in accordion ([#808](https://github.com/diplodoc-platform/transform/issues/808)) ([b8b0619](https://github.com/diplodoc-platform/transform/commit/b8b0619c7e0d2795803c9c3c7194c72cf2a8a408))

## [4.65.1](https://github.com/diplodoc-platform/transform/compare/v4.65.0...v4.65.1) (2025-12-09)


### Bug Fixes

* remove xml header from svg ([2603932](https://github.com/diplodoc-platform/transform/commit/260393252bf1ad65233814057165975ff95e5e4c))

## [4.65.0](https://github.com/diplodoc-platform/transform/compare/v4.64.2...v4.65.0) (2025-11-25)


### Features

* add svg inline options ([2194e0a](https://github.com/diplodoc-platform/transform/commit/2194e0a8b058c38b80092106855b7259658e2b1a))


### Bug Fixes

* refactoring plugin images ([dd29425](https://github.com/diplodoc-platform/transform/commit/dd2942573f1d1c44bfcffd5c7791b0a8318a5f7b))

## [4.64.2](https://github.com/diplodoc-platform/transform/compare/v4.64.1...v4.64.2) (2025-11-24)


### Bug Fixes

* fixed highlight.js ([#799](https://github.com/diplodoc-platform/transform/issues/799)) ([5230aec](https://github.com/diplodoc-platform/transform/commit/5230aec3f6c6e11333ac5b70b9b2bddc4a7bc623))

## [4.64.1](https://github.com/diplodoc-platform/transform/compare/v4.64.0...v4.64.1) (2025-11-18)


### Dependency update

* Update @diplodoc/tabs-extension to 3.7.5 ([#794](https://github.com/diplodoc-platform/transform/issues/794)) ([c7a706b](https://github.com/diplodoc-platform/transform/commit/c7a706b7849d35c06ef75fcb7480be2bf4025f10))

## [4.64.0](https://github.com/diplodoc-platform/transform/compare/v4.63.8...v4.64.0) (2025-11-14)


### Features

* delete brand color for use diplodoc/themes in other proejcts ([#772](https://github.com/diplodoc-platform/transform/issues/772)) ([4560dee](https://github.com/diplodoc-platform/transform/commit/4560dee1034681ed53ef9e123723c4dfc80b742b))

## [4.63.8](https://github.com/diplodoc-platform/transform/compare/v4.63.7...v4.63.8) (2025-11-12)


### Bug Fixes

* support CRLF in monoline svg with ([3747e28](https://github.com/diplodoc-platform/transform/commit/3747e281e3c1ebe3929d444d37899bde5bd2f14e))

## [4.63.7](https://github.com/diplodoc-platform/transform/compare/v4.63.6...v4.63.7) (2025-11-05)


### Dependency update

* Update @diplodoc/tabs-extension to 3.7.4 ([#786](https://github.com/diplodoc-platform/transform/issues/786)) ([0194943](https://github.com/diplodoc-platform/transform/commit/01949431a03cb3ad6dfb06f7889e00310ef7e2a3))

## [4.63.6](https://github.com/diplodoc-platform/transform/compare/v4.63.5...v4.63.6) (2025-11-01)


### Bug Fixes

* svg with different row attributes ([e8ac9e7](https://github.com/diplodoc-platform/transform/commit/e8ac9e7d897839be493fc2df524326e965272b1a))

## [4.63.5](https://github.com/diplodoc-platform/transform/compare/v4.63.4...v4.63.5) (2025-10-29)


### Dependency update

* Update @diplodoc/tabs-extension to 3.7.3 ([#781](https://github.com/diplodoc-platform/transform/issues/781)) ([d5619aa](https://github.com/diplodoc-platform/transform/commit/d5619aa214bec432246f1edd53b66b143ae66d01))

## [4.63.4](https://github.com/diplodoc-platform/transform/compare/v4.63.3...v4.63.4) (2025-10-24)


### Bug Fixes

* Fix svg replacement for svgs with banner ([d1aaca6](https://github.com/diplodoc-platform/transform/commit/d1aaca62c30153800e287bb6ba58306658c69afc))
* Fix svg replacement for svgs with banner ([ae5eb39](https://github.com/diplodoc-platform/transform/commit/ae5eb3953bf8b61ec19a58875d522036fe7fde29))

## [4.63.3](https://github.com/diplodoc-platform/transform/compare/v4.63.2...v4.63.3) (2025-10-20)


### Bug Fixes

* trim clipboard text ([db90f97](https://github.com/diplodoc-platform/transform/commit/db90f9765f6de34ab4e6a6bdc85c3d419fae5504))

## [4.63.2](https://github.com/diplodoc-platform/transform/compare/v4.63.1...v4.63.2) (2025-10-08)


### Bug Fixes

* change font bold for list definition ([ffe276d](https://github.com/diplodoc-platform/transform/commit/ffe276d7ee9d2b66f3f5c1551de3a07e748b95b1))

## [4.63.1](https://github.com/diplodoc-platform/transform/compare/v4.63.0...v4.63.1) (2025-10-03)


### Bug Fixes

* creating a tooltip on the client ([#770](https://github.com/diplodoc-platform/transform/issues/770)) ([766ef14](https://github.com/diplodoc-platform/transform/commit/766ef14035fc870cca1c0ff422efd1252d9f01f5))

## [4.63.0](https://github.com/diplodoc-platform/transform/compare/v4.62.0...v4.63.0) (2025-10-02)


### Features

* svg inline true/false on target image ([a7a59d2](https://github.com/diplodoc-platform/transform/commit/a7a59d2e320cdc8ca571925ef839b200b5ed2f5b))

## [4.62.0](https://github.com/diplodoc-platform/transform/compare/v4.61.1...v4.62.0) (2025-09-18)


### Features

* **styles:** add mod to disable stripe rows in table ([1efc922](https://github.com/diplodoc-platform/transform/commit/1efc92263a8be5afb02e8264482f8cf7472b0caa))
* **styles:** update table css-vars ([bfee639](https://github.com/diplodoc-platform/transform/commit/bfee639184abb7a0110ba692a9b31adc8d2c772c))

## [4.61.1](https://github.com/diplodoc-platform/transform/compare/v4.61.0...v4.61.1) (2025-09-08)


### Bug Fixes

* remove italic from dl ([696ab42](https://github.com/diplodoc-platform/transform/commit/696ab42d7772020e93767779bca802d76f30d2cb))

## [4.61.0](https://github.com/diplodoc-platform/transform/compare/v4.60.4...v4.61.0) (2025-08-28)


### Features

* add font-size css variables ([1f29d7c](https://github.com/diplodoc-platform/transform/commit/1f29d7c1918e91c91a7ff42c641cbb788c7acf1e))


### Dependency update

* Update cut extension ([2382ffe](https://github.com/diplodoc-platform/transform/commit/2382ffefb9398bf13662b278bc48b136e1a58030))

## [4.60.4](https://github.com/diplodoc-platform/transform/compare/v4.60.3...v4.60.4) (2025-08-27)


### Dependency update

* Update cut-extension to 1.0.0 version ([526acb5](https://github.com/diplodoc-platform/transform/commit/526acb531d9be3a8bb1a99aedbbdf883755672db))

## [4.60.3](https://github.com/diplodoc-platform/transform/compare/v4.60.2...v4.60.3) (2025-08-22)


### Bug Fixes

* fixed copy to clipboard button ([#747](https://github.com/diplodoc-platform/transform/issues/747)) ([c2deb68](https://github.com/diplodoc-platform/transform/commit/c2deb6880e850eefe8abc2d339d13e0b3c98168f))
* fixed key event in inline-code ([#748](https://github.com/diplodoc-platform/transform/issues/748)) ([414feda](https://github.com/diplodoc-platform/transform/commit/414fedab697face1c0591ad6dda5ac5fc831b675))
* ignore scripts ([8beb0a1](https://github.com/diplodoc-platform/transform/commit/8beb0a134bd7446052ce69f1da74a05617775752))
* remove deprecated sass warning ([53369ee](https://github.com/diplodoc-platform/transform/commit/53369ee88de09894796ed6f486739ad51116ae21))
* remove deprecated sass warning ([8beb0a1](https://github.com/diplodoc-platform/transform/commit/8beb0a134bd7446052ce69f1da74a05617775752))
* return husky ([8beb0a1](https://github.com/diplodoc-platform/transform/commit/8beb0a134bd7446052ce69f1da74a05617775752))
* rollback 18 to e2e ([f77ce0e](https://github.com/diplodoc-platform/transform/commit/f77ce0e354b7adba3f0c3338be017eefbb041870))

## [4.60.2](https://github.com/diplodoc-platform/transform/compare/v4.60.1...v4.60.2) (2025-08-06)


### Bug Fixes

* set max-height: none for .yfm mermaid svg ([8746df0](https://github.com/diplodoc-platform/transform/commit/8746df00c308cc9998a71423607e242888c1295b))

## [4.60.1](https://github.com/diplodoc-platform/transform/compare/v4.60.0...v4.60.1) (2025-08-04)


### Bug Fixes

* disable prefix in svg classes ([140eb5a](https://github.com/diplodoc-platform/transform/commit/140eb5a9e963cfeca214cfaf8606da47358176f8))

## [4.60.0](https://github.com/diplodoc-platform/transform/compare/v4.59.1...v4.60.0) (2025-07-28)


### Features

* supported sticky header for multiline table ([#746](https://github.com/diplodoc-platform/transform/issues/746)) ([6e0e682](https://github.com/diplodoc-platform/transform/commit/6e0e6821749d65c9f0b7ed73f49974b3a6192d84))


### Bug Fixes

* **styles:** fix KaTeX formula rendering ([#744](https://github.com/diplodoc-platform/transform/issues/744)) ([5e2c7d3](https://github.com/diplodoc-platform/transform/commit/5e2c7d37a924fa6b3b6407f7cca1000d933c8171))

## [4.59.1](https://github.com/diplodoc-platform/transform/compare/v4.59.0...v4.59.1) (2025-07-17)


### Bug Fixes

* fixed css variables ([#738](https://github.com/diplodoc-platform/transform/issues/738)) ([c32d00e](https://github.com/diplodoc-platform/transform/commit/c32d00eb34045ca3a3401b307cfc8acd04c5a625))
* **sticky-header:** styling thead table ([#742](https://github.com/diplodoc-platform/transform/issues/742)) ([64a835e](https://github.com/diplodoc-platform/transform/commit/64a835efd2c97dc84c2f27ba5caead609a100e89))

## [4.59.0](https://github.com/diplodoc-platform/transform/compare/v4.58.1...v4.59.0) (2025-07-09)


### Features

* copy inline code ([#730](https://github.com/diplodoc-platform/transform/issues/730)) ([a4a8f0f](https://github.com/diplodoc-platform/transform/commit/a4a8f0f9a4bc2d28268ed1d7fdb7d5b631cc636f))
* sticky thead ([#734](https://github.com/diplodoc-platform/transform/issues/734)) ([b5014b8](https://github.com/diplodoc-platform/transform/commit/b5014b89945bf2b7fb56079c33809a4eee041f33))

## [4.58.1](https://github.com/diplodoc-platform/transform/compare/v4.58.0...v4.58.1) (2025-07-04)

### Bug Fixes

- add copyclipboard trim ([a4dcb2c](https://github.com/diplodoc-platform/transform/commit/a4dcb2cd77eb3e4aa07421db3dcfe833c1a5f2a2))

## [4.58.0](https://github.com/diplodoc-platform/transform/compare/v4.57.7...v4.58.0) (2025-07-02)

### Features

- **table:** ignore table splitters in inline code (under flag) ([dcd22bd](https://github.com/diplodoc-platform/transform/commit/dcd22bdb733beddcbe3281b6ab7eba5daa26e3ba))
- **table:** ignore table splitters in math (under flag) ([567f70a](https://github.com/diplodoc-platform/transform/commit/567f70a843ec32991c6109f306a9bc5ab8ab1158))

### Bug Fixes

- **table:** fix nested tables parsing ([42ba889](https://github.com/diplodoc-platform/transform/commit/42ba889c81f208427f648fe191c87583a2dac87e))

## [4.57.7](https://github.com/diplodoc-platform/transform/compare/v4.57.6...v4.57.7) (2025-05-20)

### Bug Fixes

- Fix notes autotitles resolving for unknown langs ([d9af892](https://github.com/diplodoc-platform/transform/commit/d9af8922b3525a3d2668d588addbe7501bb7131c))

## [4.57.6](https://github.com/diplodoc-platform/transform/compare/v4.57.5...v4.57.6) (2025-05-19)

### Bug Fixes

- vk video проброс всех параметров в ссылке ([922e607](https://github.com/diplodoc-platform/transform/commit/922e6077fadf25021511becdac4ce486676a3bd6))

## [4.57.5](https://github.com/diplodoc-platform/transform/compare/v4.57.4...v4.57.5) (2025-05-15)

### Bug Fixes

- run playground-install in CI workflows ([270c543](https://github.com/diplodoc-platform/transform/commit/270c543e99e8ea436b3331f2382ece9a204b7484))

## [4.57.4](https://github.com/diplodoc-platform/transform/compare/v4.57.3...v4.57.4) (2025-05-15)

### Bug Fixes

- use `exit 0` instead of `true` in the postinstall script ([bfe89be](https://github.com/diplodoc-platform/transform/commit/bfe89be1b97d78c3c06abb2fb655921ffc556750))

## [4.57.3](https://github.com/diplodoc-platform/transform/compare/v4.57.2...v4.57.3) (2025-05-13)

### Bug Fixes

- **styles:** improved spacing handling for edge paragraphs in lists ([#708](https://github.com/diplodoc-platform/transform/issues/708)) ([f649c27](https://github.com/diplodoc-platform/transform/commit/f649c2735725ac4debe820ffc87d51443144bfd6))

## [4.57.2](https://github.com/diplodoc-platform/transform/compare/v4.57.1...v4.57.2) (2025-05-06)

### Bug Fixes

- **notes:** added default lang parameter in notes ([#705](https://github.com/diplodoc-platform/transform/issues/705)) ([0a2eae3](https://github.com/diplodoc-platform/transform/commit/0a2eae3145bb0725bf71bf19b42b32dc3f9d0fbf))

## [4.57.1](https://github.com/diplodoc-platform/transform/compare/v4.57.0...v4.57.1) (2025-05-06)

### Bug Fixes

- **notes:** fixed parsing of inline markup in note title ([#702](https://github.com/diplodoc-platform/transform/issues/702)) ([51d5550](https://github.com/diplodoc-platform/transform/commit/51d55507973f3d3c4f8e7577867640cdce10e1be))

## [4.57.0](https://github.com/diplodoc-platform/transform/compare/v4.56.0...v4.57.0) (2025-05-06)

### Features

- header anchor button ([#698](https://github.com/diplodoc-platform/transform/issues/698)) ([62fa553](https://github.com/diplodoc-platform/transform/commit/62fa553ccccb23378b26b6201733854cb4dbcd12))

### Bug Fixes

- **styles:** fixed incorrect list spacing for nested content ([#701](https://github.com/diplodoc-platform/transform/pull/701)) ([eea9a23](https://github.com/diplodoc-platform/transform/commit/eea9a23b1ec0e4d00e78a030cb33852da531fe97))

## [4.56.0](https://github.com/diplodoc-platform/transform/compare/v4.55.0...v4.56.0) (2025-04-14)

### Features

- allow use tags in svgs with local links ([#670](https://github.com/diplodoc-platform/transform/issues/670)) ([82966ec](https://github.com/diplodoc-platform/transform/commit/82966ec2b166ea909438480f35ee2a51bf599131))

## [4.55.0](https://github.com/diplodoc-platform/transform/compare/v4.54.0...v4.55.0) (2025-04-11)

### Features

- add line numbers to code blocks and improve clipboard copy functionality ([#683](https://github.com/diplodoc-platform/transform/issues/683)) ([18b42ca](https://github.com/diplodoc-platform/transform/commit/18b42ca6994c686d7c7d9269fed6229fe9d8f4c3))
- highlight inline code with a link ([#694](https://github.com/diplodoc-platform/transform/issues/694)) ([a4742c3](https://github.com/diplodoc-platform/transform/commit/a4742c3ea43e71351e5e22d8dea8e91896d83afa))

## [4.54.0](https://github.com/diplodoc-platform/transform/compare/v4.53.0...v4.54.0) (2025-04-04)

### Features

- sanitize styles by default even with custom sanitizer ([#690](https://github.com/diplodoc-platform/transform/issues/690)) ([800fa76](https://github.com/diplodoc-platform/transform/commit/800fa76bd31b754975cd43e3b71c6e7d47b5d40e))

## [4.53.0](https://github.com/diplodoc-platform/transform/compare/v4.52.0...v4.53.0) (2025-04-01)

### Features

- generate terms without template tag ([092df63](https://github.com/diplodoc-platform/transform/commit/092df6301755f16cc7df4a84e70915a8f0651681))
- implement playwright setup & e2e tests ([24be221](https://github.com/diplodoc-platform/transform/commit/24be22148b8c27fd24e65b9446c19762cf7b3165))

## [4.52.0](https://github.com/diplodoc-platform/transform/compare/v4.51.1...v4.52.0) (2025-03-31)

### Features

- allow to change sanitize fn through options ([#684](https://github.com/diplodoc-platform/transform/issues/684)) ([dc4c043](https://github.com/diplodoc-platform/transform/commit/dc4c04358ce6e16bf1d0aee2837aea9b2f3bfec5))

## [4.51.1](https://github.com/diplodoc-platform/transform/compare/v4.51.0...v4.51.1) (2025-03-27)

### Bug Fixes

- allowedSchemesAppliedToAttributes xlink:href ([#681](https://github.com/diplodoc-platform/transform/issues/681)) ([1cce543](https://github.com/diplodoc-platform/transform/commit/1cce5435378dcf27d78a7507c8accf853b98b375))

## [4.51.0](https://github.com/diplodoc-platform/transform/compare/v4.50.4...v4.51.0) (2025-03-25)

### Features

- added option to disable markdown-it-attrs ([#647](https://github.com/diplodoc-platform/transform/issues/647)) ([b8d04b9](https://github.com/diplodoc-platform/transform/commit/b8d04b9426fb587accb3e33b6daf2b2a5d9ccdc0))

### Bug Fixes

- **transform:** use lru for filesCache ([#680](https://github.com/diplodoc-platform/transform/issues/680)) ([5438ef1](https://github.com/diplodoc-platform/transform/commit/5438ef1546db50f8146151b24075ac7f57045eda))

## [4.50.4](https://github.com/diplodoc-platform/transform/compare/v4.50.3...v4.50.4) (2025-03-19)

### Bug Fixes

- **styles:** updated list margins ([#675](https://github.com/diplodoc-platform/transform/issues/675)) ([02fe6c6](https://github.com/diplodoc-platform/transform/commit/02fe6c6ad850a785d8ca47c363bd0872798a89bd))

## [4.50.3](https://github.com/diplodoc-platform/transform/compare/v4.50.2...v4.50.3) (2025-03-18)

### Bug Fixes

- **styles:** added max-height for img and svg ([#672](https://github.com/diplodoc-platform/transform/issues/672)) ([32679a9](https://github.com/diplodoc-platform/transform/commit/32679a9fb493f3d715be53544a33105658deacfa))

## [4.50.2](https://github.com/diplodoc-platform/transform/compare/v4.50.1...v4.50.2) (2025-03-18)

### Bug Fixes

- remedy a case where link's href would get incorrectly patched multiple times ([cd688a1](https://github.com/diplodoc-platform/transform/commit/cd688a1a7b46cf81436f332e2877ab8d3913dd22))

## [4.50.1](https://github.com/diplodoc-platform/transform/compare/v4.50.0...v4.50.1) (2025-03-17)

### Bug Fixes

- update tabs ([#668](https://github.com/diplodoc-platform/transform/issues/668)) ([7c4550c](https://github.com/diplodoc-platform/transform/commit/7c4550cb59cd1e67c0e2e55094ad66b38a10cf49))

## [4.50.0](https://github.com/diplodoc-platform/transform/compare/v4.49.0...v4.50.0) (2025-03-14)

### Features

- contain counters for lists ([cef4861](https://github.com/diplodoc-platform/transform/commit/cef4861cd7c42c4d98135151fc5992da14c41bad))

## [4.49.0](https://github.com/diplodoc-platform/transform/compare/v4.48.4...v4.49.0) (2025-03-11)

### Features

- Add tokens transform param ([130d89e](https://github.com/diplodoc-platform/transform/commit/130d89e98718f04cc790227fb5ee4181b7208dd0))

## [4.48.4](https://github.com/diplodoc-platform/transform/compare/v4.48.3...v4.48.4) (2025-03-06)

### Bug Fixes

- **styles:** fixed inline margins in text blocks ([#661](https://github.com/diplodoc-platform/transform/issues/661)) ([0acf6bb](https://github.com/diplodoc-platform/transform/commit/0acf6bbfe442cbad259cd2cb351d10234b897cda))

## [4.48.3](https://github.com/diplodoc-platform/transform/compare/v4.48.2...v4.48.3) (2025-03-05)

### Bug Fixes

- Fix terms escape in code ([d8caa61](https://github.com/diplodoc-platform/transform/commit/d8caa6181010b006a118213bb98023496439e3a5))

## [4.48.2](https://github.com/diplodoc-platform/transform/compare/v4.48.1...v4.48.2) (2025-03-05)

### Bug Fixes

- remedy an issue where list markers would not get properly styled in some scenarios ([a3ff359](https://github.com/diplodoc-platform/transform/commit/a3ff35902962162eb44ea519d12e18d062dd470b))

## [4.48.1](https://github.com/diplodoc-platform/transform/compare/v4.48.0...v4.48.1) (2025-03-04)

### Bug Fixes

- Fix empty notes parsing ([e6caa7d](https://github.com/diplodoc-platform/transform/commit/e6caa7dc0c6283cf8fe5b5f386a91e53e367f542))

## [4.48.0](https://github.com/diplodoc-platform/transform/compare/v4.47.4...v4.48.0) (2025-03-03)

### Features

- **styles:** added flexible customization of indents in lists ([#648](https://github.com/diplodoc-platform/transform/issues/648)) ([dd4d488](https://github.com/diplodoc-platform/transform/commit/dd4d4881f186866a89aeca72a3eac9b6e9c83a98))

## [4.47.4](https://github.com/diplodoc-platform/transform/compare/v4.47.3...v4.47.4) (2025-02-28)

### Bug Fixes

- added export for sanitize ([#650](https://github.com/diplodoc-platform/transform/issues/650)) ([f811b51](https://github.com/diplodoc-platform/transform/commit/f811b51fd30b3622910a68abe2e6f9e28e44fd9f))

## [4.47.3](https://github.com/diplodoc-platform/transform/compare/v4.47.2...v4.47.3) (2025-02-19)

### Bug Fixes

- hide iframes in print mode ([2a3c19a](https://github.com/diplodoc-platform/transform/commit/2a3c19a775c4d49ec169e167a119274592dd8cb3))

## [4.47.2](https://github.com/diplodoc-platform/transform/compare/v4.47.1...v4.47.2) (2025-02-19)

### Bug Fixes

- restore correct behavior of `yfm_no-list-reset` modifier ([8ebe6fd](https://github.com/diplodoc-platform/transform/commit/8ebe6fd016c3fd5d4a03e7bed23a72d0ce826d3a))

## [4.47.1](https://github.com/diplodoc-platform/transform/compare/v4.47.0...v4.47.1) (2025-02-17)

### Bug Fixes

- use deflist plugin in img-plugin's collect ([40c8b86](https://github.com/diplodoc-platform/transform/commit/40c8b86113895872cdca0dad1f4d5bd17ef04dfa))

## [4.47.0](https://github.com/diplodoc-platform/transform/compare/v4.46.0...v4.47.0) (2025-02-12)

### Features

- add css-var: info-color ([#564](https://github.com/diplodoc-platform/transform/issues/564)) ([30150b1](https://github.com/diplodoc-platform/transform/commit/30150b10e23ec122077d7de829465884c5961311))

### Dependency update

- Update plugins ([a7f0f6b](https://github.com/diplodoc-platform/transform/commit/a7f0f6bcf15f95f3eb8a0b8cb338a926b15eabb8))

## [4.46.0](https://github.com/diplodoc-platform/transform/compare/v4.45.5...v4.46.0) (2025-02-11)

### Features

- add skipLinkFileCheck option ([2b694a7](https://github.com/diplodoc-platform/transform/commit/2b694a730b1b0f8ffdbf812a7a5ae6156da97b91))

## [4.45.5](https://github.com/diplodoc-platform/transform/compare/v4.45.4...v4.45.5) (2025-02-05)

### Bug Fixes

- Revert "fix: make image plugin aware of the token stream" ([31e8e69](https://github.com/diplodoc-platform/transform/commit/31e8e6922a3517ac172ef6ce27b779d8d2d2f294))

## [4.45.4](https://github.com/diplodoc-platform/transform/compare/v4.45.3...v4.45.4) (2025-02-05)

### Bug Fixes

- added tab-size support for top-level content and code elements ([#632](https://github.com/diplodoc-platform/transform/issues/632)) ([892c8a6](https://github.com/diplodoc-platform/transform/commit/892c8a61b9b48da760b214eb7f0d6bc193fda25b))
- restore list margins when nested within certain elements ([bb883c4](https://github.com/diplodoc-platform/transform/commit/bb883c4b51c8c97ecc9eb9524c06ab0a724b3740))

## [4.45.3](https://github.com/diplodoc-platform/transform/compare/v4.45.2...v4.45.3) (2025-02-04)

### Bug Fixes

- improve display styles for ordered lists ([6f817c7](https://github.com/diplodoc-platform/transform/commit/6f817c7e075aaec110d61cbc1584699ebebd523a))
- make image plugin aware of the token stream ([ee690da](https://github.com/diplodoc-platform/transform/commit/ee690dadc5c66e241e846e416f9df80a21c2e002))

## [4.45.2](https://github.com/diplodoc-platform/transform/compare/v4.45.1...v4.45.2) (2025-02-03)

### Bug Fixes

- ignore postinstall exit code ([95c28b1](https://github.com/diplodoc-platform/transform/commit/95c28b19525ece77141956cd1a7c051be2c28395))

## [4.45.1](https://github.com/diplodoc-platform/transform/compare/v4.45.0...v4.45.1) (2025-02-03)

### Bug Fixes

- change local resolution alias to something that works with scss loader ([46ced41](https://github.com/diplodoc-platform/transform/commit/46ced419f6dc3da357c8cf57eac6d72ac64dd105))

## [4.45.0](https://github.com/diplodoc-platform/transform/compare/v4.44.1...v4.45.0) (2025-02-03)

### Features

- playground integration ([b3f3235](https://github.com/diplodoc-platform/transform/commit/b3f32354c25cd911d053f8d4b683ae9456ccf04a))

### Bug Fixes

- lint touch-ups ([2adab05](https://github.com/diplodoc-platform/transform/commit/2adab059ad183ba89c7d21d4e760f5ca90e2bf93))

## [4.44.1](https://github.com/diplodoc-platform/transform/compare/v4.44.0...v4.44.1) (2025-01-30)

### Bug Fixes

- open cuts in pdf ([0f30e99](https://github.com/diplodoc-platform/transform/commit/0f30e99d49381516f09489481efc5b4a8fb002fe))

## [4.44.0](https://github.com/diplodoc-platform/transform/compare/v4.43.0...v4.44.0) (2025-01-29)

### Features

- bump cut plagin version ([228796e](https://github.com/diplodoc-platform/transform/commit/228796e96cc1757cc905ca1c029571bc74db9a14))

## [4.43.0](https://github.com/diplodoc-platform/transform/compare/v4.42.4...v4.43.0) (2025-01-27)

### Features

- make included option by default ([#609](https://github.com/diplodoc-platform/transform/issues/609)) ([fc23b65](https://github.com/diplodoc-platform/transform/commit/fc23b6559b3ae43a637a3bd3eaed39336a631b1d))

## [4.42.4](https://github.com/diplodoc-platform/transform/compare/v4.42.3...v4.42.4) (2025-01-22)

### Bug Fixes

- Extend csp rules for vk video plugin ([e9cc80f](https://github.com/diplodoc-platform/transform/commit/e9cc80f25d837854e70d65501e10297059f9915a))
- Update release infrastructure ([dbf0ad6](https://github.com/diplodoc-platform/transform/commit/dbf0ad603b751ad33b886125a6cc34adc9ef2a49))

### Dependency update

- Updage cut-extension ([b955994](https://github.com/diplodoc-platform/transform/commit/b9559941aa7cef6900f08e57e4239596c8b9f975))

## [4.42.3](https://github.com/diplodoc-platform/transform/compare/v4.42.2...v4.42.3) (2025-01-14)

### Bug Fixes

- lodash import ([93f3687](https://github.com/diplodoc-platform/transform/commit/93f368700b96dd1977b52b13129a8738325cb860))

## [4.42.2](https://github.com/diplodoc-platform/transform/compare/v4.42.1...v4.42.2) (2025-01-13)

### Bug Fixes

- force focus on closing term prevents switching to other elements on a click ([#599](https://github.com/diplodoc-platform/transform/issues/599)) ([e8caa68](https://github.com/diplodoc-platform/transform/commit/e8caa68384b2cfa52327c40ad0799dc82514d742))

## [4.42.1](https://github.com/diplodoc-platform/transform/compare/v4.42.0...v4.42.1) (2025-01-10)

### Bug Fixes

- incorrect focus setting when opening multiple terms sequentially ([#596](https://github.com/diplodoc-platform/transform/issues/596)) ([1630254](https://github.com/diplodoc-platform/transform/commit/1630254ae68acb3e4dbbfb10e8462a111a635167))

## [4.42.0](https://github.com/diplodoc-platform/transform/compare/v4.41.1...v4.42.0) (2025-01-09)

### Features

- implement tests for collect.transform ([f1247b4](https://github.com/diplodoc-platform/transform/commit/f1247b49e8d0481079608e19ac688aeb2da55e2d))
- implement ways to interact with collect via transform API ([f3d1a3a](https://github.com/diplodoc-platform/transform/commit/f3d1a3aefaea2453465010366f03eb237503643b))

## [4.41.1](https://github.com/diplodoc-platform/transform/compare/v4.41.0...v4.41.1) (2024-12-25)

### Bug Fixes

- move ts-dedent to normal deps ([#593](https://github.com/diplodoc-platform/transform/issues/593)) ([5f277a1](https://github.com/diplodoc-platform/transform/commit/5f277a1f4164153a3d1008c91257bd5bd447286b))

## [4.41.0](https://github.com/diplodoc-platform/transform/compare/v4.40.1...v4.41.0) (2024-12-18)

### Features

- bump cut plagin version ([76b4e7a](https://github.com/diplodoc-platform/transform/commit/76b4e7aab9def6b0ec88dc5494cff9e33f765b47))

## [4.40.1](https://github.com/diplodoc-platform/transform/compare/v4.40.0...v4.40.1) (2024-12-18)

### Bug Fixes

- **BREAKING** refactor frontmatter API ([3cdecd9](https://github.com/diplodoc-platform/transform/commit/3cdecd94df2f16eb64519922579b8ad25962c6ad))

## [4.40.0](https://github.com/diplodoc-platform/transform/compare/v4.39.0...v4.40.0) (2024-11-27)

### Features

- **deps:** update cut and file extensions ([#576](https://github.com/diplodoc-platform/transform/issues/576)) ([32dc5fb](https://github.com/diplodoc-platform/transform/commit/32dc5fbbd03a41694ef12203136daa03cb535a11))

## [4.39.0](https://github.com/diplodoc-platform/transform/compare/v4.38.2...v4.39.0) (2024-11-20)

### Features

- bump cut-extension to v0.4.0 ([#575](https://github.com/diplodoc-platform/transform/issues/575)) ([9e2c732](https://github.com/diplodoc-platform/transform/commit/9e2c7321c0f95a13f4d0f14752d37816764a72af))
- **file:** replaced own plugin with file-extension ([#572](https://github.com/diplodoc-platform/transform/issues/572)) ([9f209d6](https://github.com/diplodoc-platform/transform/commit/9f209d69a1bb551bd0755dd6b48f260ba6fdd540))

## [4.38.2](https://github.com/diplodoc-platform/transform/compare/v4.38.1...v4.38.2) (2024-11-18)

### Bug Fixes

- Fix notitle includef for empty files ([39be5e4](https://github.com/diplodoc-platform/transform/commit/39be5e4ee096082dc45d46d02b5d1218e8bf5efd))

## [4.38.1](https://github.com/diplodoc-platform/transform/compare/v4.38.0...v4.38.1) (2024-11-18)

### Bug Fixes

- looking for a title by all tokens and not just even ([a69f5e0](https://github.com/diplodoc-platform/transform/commit/a69f5e0f486a1e754ba3ce14b8694cacde1a850b))

## [4.38.0](https://github.com/diplodoc-platform/transform/compare/v4.37.1...v4.38.0) (2024-11-15)

### Features

- **anchors:** remove unsupported chars from heading ids ([34c3f1b](https://github.com/diplodoc-platform/transform/commit/34c3f1b85f7577bf63c9a8ff2830673382643eb4))

### Bug Fixes

- **sanitize:** added error output ([c7870d9](https://github.com/diplodoc-platform/transform/commit/c7870d90e7054d13676245a97b805da4437dc71e))

## [4.37.1](https://github.com/diplodoc-platform/transform/compare/v4.37.0...v4.37.1) (2024-11-15)

### Bug Fixes

- check real path for included file in case of symlink ([7096441](https://github.com/diplodoc-platform/transform/commit/70964418fb6387f6094ead328cc01900c0d4a80d))

## [4.37.0](https://github.com/diplodoc-platform/transform/compare/v4.36.0...v4.37.0) (2024-11-13)

### Features

- replace relative path to path trace logic for included ([#556](https://github.com/diplodoc-platform/transform/issues/556)) ([a3d8f52](https://github.com/diplodoc-platform/transform/commit/a3d8f526f8acbbfcbb74cfa1021a538235f07524))

## [4.36.0](https://github.com/diplodoc-platform/transform/compare/v4.35.0...v4.36.0) (2024-11-08)

### Features

- **imsize:** rework image styling to get more control ([#549](https://github.com/diplodoc-platform/transform/issues/549)) ([3036e6d](https://github.com/diplodoc-platform/transform/commit/3036e6d36183398fa6db4fce1556cab07b930cf7))

### Bug Fixes

- **code:** Add ability to disable SEO optimization for titles ([4f3f098](https://github.com/diplodoc-platform/transform/commit/4f3f098aeb5f14dbad62c99c440efaffe3977e3e))
- **code:** Add ability to disable SEO optimization for titles ([c808d20](https://github.com/diplodoc-platform/transform/commit/c808d205fbacaf0f08d97cc9e0928e7168f7255e))
- **code:** Add ability to disable SEO optimization for titles ([2682b6b](https://github.com/diplodoc-platform/transform/commit/2682b6bc412d3fd00e5784dbfc221e7b1544e144))
- **code:** Fix Display Issues with Untitled Notes ([d8ad8a5](https://github.com/diplodoc-platform/transform/commit/d8ad8a5ec0084097ec4d86a11a7db141c092a0a7))
- **code:** Fix Display Issues with Untitled Notes ([a053f4c](https://github.com/diplodoc-platform/transform/commit/a053f4ca90545fa16fa6f465e8a9d92b85d8fdb1))

## [4.35.0](https://github.com/diplodoc-platform/transform/compare/v4.34.0...v4.35.0) (2024-11-06)

### Features

- support custom csp from transform ([0d670f4](https://github.com/diplodoc-platform/transform/commit/0d670f423f2f180d7867c1ac09ead3408188506c))
- support video by url only ([3d2469d](https://github.com/diplodoc-platform/transform/commit/3d2469d6f3239f17e5ab5823312d573be67ecab1))

## [4.34.0](https://github.com/diplodoc-platform/transform/compare/v4.33.0...v4.34.0) (2024-10-22)

### Features

- add included ignore includes ([#542](https://github.com/diplodoc-platform/transform/issues/542)) ([1495b47](https://github.com/diplodoc-platform/transform/commit/1495b47c0c2d78649fdf6678c942e51d3db54334))

## [4.33.0](https://github.com/diplodoc-platform/transform/compare/v4.32.4...v4.33.0) (2024-10-22)

### Features

- **dist:** export css and js without tabs and cuts ([#540](https://github.com/diplodoc-platform/transform/issues/540)) ([7fa01c7](https://github.com/diplodoc-platform/transform/commit/7fa01c7333ebaec2f07de7cd9b6bd838a974ee4a))

## [4.32.4](https://github.com/diplodoc-platform/transform/compare/v4.32.3...v4.32.4) (2024-10-21)

### Bug Fixes

- add included ignore includes ([#538](https://github.com/diplodoc-platform/transform/issues/538)) ([a3b2d77](https://github.com/diplodoc-platform/transform/commit/a3b2d77487f8653d7683f9672dde33c99a8b43a5))

## [4.32.3](https://github.com/diplodoc-platform/transform/compare/v4.32.2...v4.32.3) (2024-10-21)

### Bug Fixes

- bump tabs plugin v3.5.0 ([aa6f391](https://github.com/diplodoc-platform/transform/commit/aa6f3915dc24ac175a29db2109e4ab667b8b4dff))

## [4.32.2](https://github.com/diplodoc-platform/transform/compare/v4.32.1...v4.32.2) (2024-10-01)

### Bug Fixes

- do an `isArray` check first when transforming front matter values ([7f918f5](https://github.com/diplodoc-platform/transform/commit/7f918f5958128b7db98d294f2ded2dfd6274ad91))

## [4.32.1](https://github.com/diplodoc-platform/transform/compare/v4.32.0...v4.32.1) (2024-10-01)

### Bug Fixes

- replace variables with values ([34ec9a9](https://github.com/diplodoc-platform/transform/commit/34ec9a9602e378955f88982f99891b235c8e98f3))

## [4.32.0](https://github.com/diplodoc-platform/transform/compare/v4.31.3...v4.32.0) (2024-09-30)

### Features

- add css-api ([#515](https://github.com/diplodoc-platform/transform/issues/515)) ([d9b2284](https://github.com/diplodoc-platform/transform/commit/d9b2284d33b79c934746041060560ae177fa1668))
- **deps:** bump diplodoc/tabs-extension to v3.4.0 ([#522](https://github.com/diplodoc-platform/transform/issues/522)) ([357ad7c](https://github.com/diplodoc-platform/transform/commit/357ad7cae2133d6c1a6fa83f98ab04dd07a7b10c))
- fump cut plugin ([324d200](https://github.com/diplodoc-platform/transform/commit/324d200d89660bed298d18cce03192b803834392))
- liquid markdown front matter separately from the rest of the content ([7230d7f](https://github.com/diplodoc-platform/transform/commit/7230d7fe4ef2f4e8186b7c892a54a5d60ca27896))

## [4.31.3](https://github.com/diplodoc-platform/transform/compare/v4.31.2...v4.31.3) (2024-09-20)

### Bug Fixes

- bump tab plugin ([9775a64](https://github.com/diplodoc-platform/transform/commit/9775a64b703a57ed1694a35b9979196b27ccf6e4))

## [4.31.2](https://github.com/diplodoc-platform/transform/compare/v4.31.1...v4.31.2) (2024-09-17)

### Bug Fixes

- add useLegacyConditions ([#508](https://github.com/diplodoc-platform/transform/issues/508)) ([56273ef](https://github.com/diplodoc-platform/transform/commit/56273efbc214a7d8eb19043bcd030df26df41efb))
- Ignore tag style, if sanitize cant parse CSS inside it [#506](https://github.com/diplodoc-platform/transform/issues/506) ([#507](https://github.com/diplodoc-platform/transform/issues/507)) ([182985d](https://github.com/diplodoc-platform/transform/commit/182985d7a2bfe60bc6501db85c0e9040c9dd97e5))

## [4.31.1](https://github.com/diplodoc-platform/transform/compare/v4.31.0...v4.31.1) (2024-09-17)

### Bug Fixes

- add included read file sync ([#509](https://github.com/diplodoc-platform/transform/issues/509)) ([8534be2](https://github.com/diplodoc-platform/transform/commit/8534be2b306046552aa3f8dc931e8edf856da4a6))

## [4.31.0](https://github.com/diplodoc-platform/transform/compare/v4.30.2...v4.31.0) (2024-09-11)

### Features

- add merge included optimisation ([#504](https://github.com/diplodoc-platform/transform/issues/504)) ([b30899e](https://github.com/diplodoc-platform/transform/commit/b30899e3eb48d0c6e802e319bb64f7ab2e27f88a))

## [4.30.2](https://github.com/diplodoc-platform/transform/compare/v4.30.1...v4.30.2) (2024-09-06)

### Bug Fixes

- update @diplodoc/tabs-extension ([6b270c3](https://github.com/diplodoc-platform/transform/commit/6b270c3e687c8b44052f05370529a8c22f835a31))

## [4.30.1](https://github.com/diplodoc-platform/transform/compare/v4.30.0...v4.30.1) (2024-09-05)

### Bug Fixes

- Fix link to build script ([4b5ce79](https://github.com/diplodoc-platform/transform/commit/4b5ce79f77ad9639197be44ab4b4f69c0fbd45e9))

## [4.30.0](https://github.com/diplodoc-platform/transform/compare/v4.29.0...v4.30.0) (2024-09-05)

### Features

- add merge included ([#485](https://github.com/diplodoc-platform/transform/issues/485)) ([0cf1e0e](https://github.com/diplodoc-platform/transform/commit/0cf1e0efb88a0b53fd1871b119208dff77cdf185))
- add yandex video, vk video iframes ([6a5033a](https://github.com/diplodoc-platform/transform/commit/6a5033aa88256d70b3615c0f07ec637f3ea2e3ed))

### Bug Fixes

- Trim new video formats names ([b48d452](https://github.com/diplodoc-platform/transform/commit/b48d452abf39531ac85eb8109a1c8e6b0f5ec827))

## [4.29.0](https://github.com/diplodoc-platform/transform/compare/v4.28.3...v4.29.0) (2024-09-05)

### Features

- add cut plugin ([540e7f0](https://github.com/diplodoc-platform/transform/commit/540e7f0bca98182f724ac2309b5c1c86a5095629))
- replace cut with an extension from separate package ([9964674](https://github.com/diplodoc-platform/transform/commit/99646747ef591225b88114113a3f6c3c02c7de82))

## [4.28.3](https://github.com/diplodoc-platform/transform/compare/v4.28.2...v4.28.3) (2024-09-02)

### Bug Fixes

- **a11y:** set role button for term ([0467211](https://github.com/diplodoc-platform/transform/commit/0467211a8e8e6180218071288921236bc33531c3))
- Add data-no-index attribute to anchors ([b9be4a2](https://github.com/diplodoc-platform/transform/commit/b9be4a23d5822f04e30057376ef7d8810833f0ca))

## [4.28.2](https://github.com/diplodoc-platform/transform/compare/v4.28.1...v4.28.2) (2024-08-21)

### Bug Fixes

- clipboard aria-label & term role ([#490](https://github.com/diplodoc-platform/transform/issues/490)) ([abc298f](https://github.com/diplodoc-platform/transform/commit/abc298f78886b0444e892a4cb2c882f52ae3a115))

## [4.28.1](https://github.com/diplodoc-platform/transform/compare/v4.28.0...v4.28.1) (2024-08-20)

### Bug Fixes

- clipboard opacity on hover ([#488](https://github.com/diplodoc-platform/transform/issues/488)) ([91c6fc8](https://github.com/diplodoc-platform/transform/commit/91c6fc80354053b2ed4a86a8f3de436aa5cd05e0))

## [4.28.0](https://github.com/diplodoc-platform/transform/compare/v4.27.0...v4.28.0) (2024-08-20)

### Features

- add autotitle cache context ([#483](https://github.com/diplodoc-platform/transform/issues/483)) ([3ce51f7](https://github.com/diplodoc-platform/transform/commit/3ce51f7bf71786f5617b97eeaf0e7c4df615e952))
- bump tabs plugin ([18e49aa](https://github.com/diplodoc-platform/transform/commit/18e49aa98679fa6a677d76e7285fc13f08319011))
- improve focus behavior on terms, anchors, clipboard button ([#486](https://github.com/diplodoc-platform/transform/issues/486)) ([4323b50](https://github.com/diplodoc-platform/transform/commit/4323b5039de79d8e93c4cd06c7a18c00b589fb1f))

## [4.27.0](https://github.com/diplodoc-platform/transform/compare/v4.26.0...v4.27.0) (2024-08-15)

### Features

- update @diplodoc/tabs-extension package to v3.2.0 ([#482](https://github.com/diplodoc-platform/transform/issues/482)) ([86d77a7](https://github.com/diplodoc-platform/transform/commit/86d77a718aa4a0ff7966533128c7197d6d0bf66e))

### Bug Fixes

- Fix inline rendering beheavior ([60bdf22](https://github.com/diplodoc-platform/transform/commit/60bdf22c69795d75fd81a15ca4934d5e617c4ed4))

## [4.26.0](https://github.com/diplodoc-platform/transform/compare/v4.25.1...v4.26.0) (2024-08-06)

### Features

- Add transformInline method ([b8db80a](https://github.com/diplodoc-platform/transform/commit/b8db80a11ff1f6ebb013e0c062a02560bc986d1e)), closes [#393](https://github.com/diplodoc-platform/transform/issues/393)
- use &lt;details&gt; tag for cuts ([#476](https://github.com/diplodoc-platform/transform/issues/476)) ([dca71bb](https://github.com/diplodoc-platform/transform/commit/dca71bb11c133f76d481a7abf6e01ce98e5e8cbe))

## [4.25.1](https://github.com/diplodoc-platform/transform/compare/v4.25.0...v4.25.1) (2024-07-31)

### Bug Fixes

- Fix liquid conditions corner cases ([079a5cd](https://github.com/diplodoc-platform/transform/commit/079a5cdab2dd8d422bd2c64d32e66c5a95af4547))

## [4.25.0](https://github.com/diplodoc-platform/transform/compare/v4.24.0...v4.25.0) (2024-07-30)

### Features

- add aria-live for term popup ([#470](https://github.com/diplodoc-platform/transform/issues/470)) ([7fafa30](https://github.com/diplodoc-platform/transform/commit/7fafa30433d15eb3ab1f5bc56972a3a0da9f1683))

### Bug Fixes

- unfoldIncludes should handle errors without path field ([#472](https://github.com/diplodoc-platform/transform/issues/472)) ([501c77b](https://github.com/diplodoc-platform/transform/commit/501c77bf3d2666a3adb6c7b3818fbfc1f0f3fd58))

## [4.24.0](https://github.com/diplodoc-platform/transform/compare/v4.23.0...v4.24.0) (2024-07-23)

### Features

- add wide modal in trasform ([3a8ea7c](https://github.com/diplodoc-platform/transform/commit/3a8ea7cb8fd774bc9d959e721646d103777411ab))

## [4.23.0](https://github.com/diplodoc-platform/transform/compare/v4.22.0...v4.23.0) (2024-07-22)

### Features

- add wide modal in trasform ([783d621](https://github.com/diplodoc-platform/transform/commit/783d6211a733eb4049110beb817726fd56faf45b))

## [4.22.0](https://github.com/diplodoc-platform/transform/compare/v4.21.0...v4.22.0) (2024-07-19)

### Features

- refactor custom attrs ([971d02a](https://github.com/diplodoc-platform/transform/commit/971d02ab2e096fa08d91b6494ce59f78bd108eee))

## [4.21.0](https://github.com/diplodoc-platform/transform/compare/v4.20.0...v4.21.0) (2024-07-15)

### Features

- add custom attrs ([1c3bc13](https://github.com/diplodoc-platform/transform/commit/1c3bc13bb499ff4d79b961b0d08c927afda46c44))
- escape question mark from anchor ([#460](https://github.com/diplodoc-platform/transform/issues/460)) ([5f35b15](https://github.com/diplodoc-platform/transform/commit/5f35b15bd572313c7bbec0aca15d5840fec9c97d))

### Bug Fixes

- pop-up definition overlaps header ([#457](https://github.com/diplodoc-platform/transform/issues/457)) ([d0a7c66](https://github.com/diplodoc-platform/transform/commit/d0a7c66e35050051ec444e8b3b1a39e74f2182fb))

## [4.20.0](https://github.com/diplodoc-platform/transform/compare/v4.19.1...v4.20.0) (2024-07-02)

### Features

- bump tabs plugin version ([ad296b5](https://github.com/diplodoc-platform/transform/commit/ad296b504e492dff2708de53f3320b66b5a24fb0))

### Bug Fixes

- terms extend beyond right edge of screen ([#447](https://github.com/diplodoc-platform/transform/issues/447)) ([04afecf](https://github.com/diplodoc-platform/transform/commit/04afecff52598053da7379bca2690a5be0e32042))

## [4.19.1](https://github.com/diplodoc-platform/transform/compare/v4.19.0...v4.19.1) (2024-06-17)

### Bug Fixes

- **table:** make the parsing of cell class stricter ([#444](https://github.com/diplodoc-platform/transform/issues/444)) ([8932d81](https://github.com/diplodoc-platform/transform/commit/8932d81aa99a681be7fc44ff50f3800b4e11afbf))

## [4.19.0](https://github.com/diplodoc-platform/transform/compare/v4.18.0...v4.19.0) (2024-06-11)

### Features

- bump tabs version ([54bf7d7](https://github.com/diplodoc-platform/transform/commit/54bf7d713175cdacd90d1f3f8a124ceea23e368a))
- **checkbox:** add disabled option to prevent disabled attribute from being set for checkboxes ([30272fe](https://github.com/diplodoc-platform/transform/commit/30272fef031a710efcafc1fcf9516886203da26d))
- **table:** add support for row/col spans in multiline tables ([cafabdf](https://github.com/diplodoc-platform/transform/commit/cafabdf4c6f3e370bc85921693a2b3cbf3dcd467))

### Bug Fixes

- Fix liquid conditions ([39d6be1](https://github.com/diplodoc-platform/transform/commit/39d6be1aff7eca4688efeff345dd3885978ba331))

## [4.18.0](https://github.com/diplodoc-platform/transform/compare/v4.17.2...v4.18.0) (2024-06-05)

### Features

- add print styles for term plugin ([3c1576a](https://github.com/diplodoc-platform/transform/commit/3c1576ac57ae6cbf1f68fc65f7dc911b49e54b38))
- display all tabs sequentially ([fb5e241](https://github.com/diplodoc-platform/transform/commit/fb5e241c4e283ba0c957b73889b7ffdc80a9da22))
- liquid returns result with type as type of variable ([f5af53c](https://github.com/diplodoc-platform/transform/commit/f5af53c689a593e46108a2d898e9eb7da2583c63))

### Bug Fixes

- display content of cut block in print mode ([73ffb2a](https://github.com/diplodoc-platform/transform/commit/73ffb2ae89768129a64972a83e5c2adf18cc8c7b))
- make anchor opacity 0 and 1 instead of changing visibility ([#432](https://github.com/diplodoc-platform/transform/issues/432)) ([d081bbe](https://github.com/diplodoc-platform/transform/commit/d081bbe82601610135555d476f03b29ec09a171d))

## [4.17.2](https://github.com/diplodoc-platform/transform/compare/v4.17.1...v4.17.2) (2024-05-29)

### Bug Fixes

- Fix liquid conditions ([3f7603d](https://github.com/diplodoc-platform/transform/commit/3f7603dd099e0466ff29078f935dfbea3e5f9407))

## [4.17.1](https://github.com/diplodoc-platform/transform/compare/v4.17.0...v4.17.1) (2024-05-28)

### Bug Fixes

- Fix liquid conditions processing ([8a3628c](https://github.com/diplodoc-platform/transform/commit/8a3628c916a687f4a2f17928c786911be734cb42))

## [4.17.0](https://github.com/diplodoc-platform/transform/compare/v4.16.1...v4.17.0) (2024-05-17)

### Features

- **cut:** add-margin-bottom-cut ([6d42230](https://github.com/diplodoc-platform/transform/commit/6d422307d6fb2e7eb5104d933aec3dd70e1f366b))

### Bug Fixes

- Fix liquid conditions inside notes ([668c1d4](https://github.com/diplodoc-platform/transform/commit/668c1d43f8d196776cf0baca1b49872f557d6a72))

## [4.16.1](https://github.com/diplodoc-platform/transform/compare/v4.16.0...v4.16.1) (2024-05-17)

### Bug Fixes

- set href to anchor to empty for non getPublicPath builds ([#419](https://github.com/diplodoc-platform/transform/issues/419)) ([60469e2](https://github.com/diplodoc-platform/transform/commit/60469e237b3e7ed01ad7d52f93e42616fdd67a3b))

## [4.16.0](https://github.com/diplodoc-platform/transform/compare/v4.15.0...v4.16.0) (2024-05-16)

### Features

- Support options conditions `strict` value ([d11e6c0](https://github.com/diplodoc-platform/transform/commit/d11e6c00166119afe9da273dd1b60a550c355a4e))

### Bug Fixes

- change isAbsolute to includes double slashes ([#418](https://github.com/diplodoc-platform/transform/issues/418)) ([da4c652](https://github.com/diplodoc-platform/transform/commit/da4c652803d4ca5106076124c58755167152c312))

## [4.15.0](https://github.com/diplodoc-platform/transform/compare/v4.14.2...v4.15.0) (2024-05-08)

### Features

- add default public path ([#414](https://github.com/diplodoc-platform/transform/issues/414)) ([622c7c8](https://github.com/diplodoc-platform/transform/commit/622c7c85030881518b601beabec7b088291eab1b))

## [4.14.2](https://github.com/diplodoc-platform/transform/compare/v4.14.1...v4.14.2) (2024-05-07)

### Bug Fixes

- disable by default new markdownlint rules ([ebb5291](https://github.com/diplodoc-platform/transform/commit/ebb5291acadbb0098438602b80e0f6d97a923309))

## [4.14.1](https://github.com/diplodoc-platform/transform/compare/v4.14.0...v4.14.1) (2024-05-03)

### Bug Fixes

- handling of multiple block anchors in transform ([ff507ba](https://github.com/diplodoc-platform/transform/commit/ff507ba3a6e642b1097c376a58414db44195acf6))

## [4.14.0](https://github.com/diplodoc-platform/transform/compare/v4.13.1...v4.14.0) (2024-05-02)

### Features

- add relative path resolution for links ([#407](https://github.com/diplodoc-platform/transform/issues/407)) ([ee159f4](https://github.com/diplodoc-platform/transform/commit/ee159f4e91e468d70a144c0c08b580e00eb48505))

## [4.13.1](https://github.com/diplodoc-platform/transform/compare/v4.13.0...v4.13.1) (2024-04-09)

### Bug Fixes

- add dirname to config ([3d838be](https://github.com/diplodoc-platform/transform/commit/3d838be8a6d7adb04c512eae12a59aac1052b61b))

## [4.13.0](https://github.com/diplodoc-platform/transform/compare/v4.12.0...v4.13.0) (2024-04-09)

### Features

- add svgo ([963782b](https://github.com/diplodoc-platform/transform/commit/963782b6f01ef8fbe75f30b6911ea2de4f4f15a0))

## [4.12.0](https://github.com/diplodoc-platform/transform/compare/v4.11.0...v4.12.0) (2024-04-05)

### Features

- add tr-TR, kk-KZ, uz-UZ, bg-BG, zh-TW, zh-CN, pt-PT, et-EE, el-GR langs ([#396](https://github.com/diplodoc-platform/transform/issues/396)) ([c3c5a42](https://github.com/diplodoc-platform/transform/commit/c3c5a42f0ddece2ca29ab54ef9b4eab62257ab57))

## [4.11.0](https://github.com/diplodoc-platform/transform/compare/v4.10.8...v4.11.0) (2024-03-11)

### Features

- update tabs extension to 2.1.0 ([#390](https://github.com/diplodoc-platform/transform/issues/390)) ([cd07183](https://github.com/diplodoc-platform/transform/commit/cd07183797b3c587e56f00372e648ca6a597d920))

## [4.10.8](https://github.com/diplodoc-platform/transform/compare/v4.10.7...v4.10.8) (2024-03-05)

### Bug Fixes

- **anchors:** use entire heading text for auto named anchors ([#384](https://github.com/diplodoc-platform/transform/issues/384)) ([e3c725b](https://github.com/diplodoc-platform/transform/commit/e3c725b93fe2c6517cf5ac210a1cb6c7e65281a3))

## [4.10.7](https://github.com/diplodoc-platform/transform/compare/v4.10.6...v4.10.7) (2024-03-04)

### Bug Fixes

- anchors in tabs ([ab7d5b1](https://github.com/diplodoc-platform/transform/commit/ab7d5b1647ca80b528e0a0569389d401ba9d7bab))

## [4.10.6](https://github.com/diplodoc-platform/transform/compare/v4.10.5...v4.10.6) (2024-02-29)

### Bug Fixes

- update tabs-extension ([#380](https://github.com/diplodoc-platform/transform/issues/380)) ([57ccae9](https://github.com/diplodoc-platform/transform/commit/57ccae9f23c91a169f7bcef851d3a465ac4cae43))

## [4.10.5](https://github.com/diplodoc-platform/transform/compare/v4.10.4...v4.10.5) (2024-02-28)

### Bug Fixes

- **styles:** remove margin only on first or last element in table cell ([#377](https://github.com/diplodoc-platform/transform/issues/377)) ([f4bd5fe](https://github.com/diplodoc-platform/transform/commit/f4bd5fe468de57038a78fe6ed8942096967b4c8e))
- **styles:** set vertical-align:top for table cells ([#379](https://github.com/diplodoc-platform/transform/issues/379)) ([0db5b84](https://github.com/diplodoc-platform/transform/commit/0db5b84f4ecc01b2ad7d9d1e953d943b53ef360c))

## [4.10.4](https://github.com/diplodoc-platform/transform/compare/v4.10.3...v4.10.4) (2024-02-14)

### Bug Fixes

- absolute anchors ([30f943b](https://github.com/diplodoc-platform/transform/commit/30f943be1730d995c5782b2ab6f7c35bccff0cbf))

## [4.10.3](https://github.com/diplodoc-platform/transform/compare/v4.10.2...v4.10.3) (2024-02-08)

### Bug Fixes

- Update tabs extension ([f497672](https://github.com/diplodoc-platform/transform/commit/f4976726e229b55d6e0948e9a386f55b173c9e93))

## [4.10.2](https://github.com/diplodoc-platform/transform/compare/v4.10.1...v4.10.2) (2024-02-07)

### Bug Fixes

- Update tabs extension ([a38f3d2](https://github.com/diplodoc-platform/transform/commit/a38f3d23395a8bd9cf9046158142a05419b84506))

## [4.10.1](https://github.com/diplodoc-platform/transform/compare/v4.10.0...v4.10.1) (2024-02-07)

### Bug Fixes

- ol in cut after ol ([3d691da](https://github.com/diplodoc-platform/transform/commit/3d691dac00b09eecddcbd149fc4c90af228f62ab))

## [4.10.0](https://github.com/diplodoc-platform/transform/compare/v4.9.0...v4.10.0) (2024-02-01)

### Features

- **note:** support he-IL, es-ES, fr-FR, cs-CZ, ar-SA langs ([#365](https://github.com/diplodoc-platform/transform/issues/365)) ([a925e1b](https://github.com/diplodoc-platform/transform/commit/a925e1b1931b2625475f2af12e10af54143b15d4))

## [4.9.0](https://github.com/diplodoc-platform/transform/compare/v4.8.2...v4.9.0) (2024-02-01)

### Features

- Add notesAutotitle prop ([9a89834](https://github.com/diplodoc-platform/transform/commit/9a898346a9aba8a04ca37a41de56f37db7809322))

### Bug Fixes

- add `object-fit: contain` for images ([9ee96c7](https://github.com/diplodoc-platform/transform/commit/9ee96c71c851de8ea6e2ec4b857f86ec92a61a89))

## [4.8.2](https://github.com/diplodoc-platform/transform/compare/v4.8.1...v4.8.2) (2024-01-18)

### Bug Fixes

- **Changelogs:** storyId as string, fix parse last line ([#361](https://github.com/diplodoc-platform/transform/issues/361)) ([e4aa941](https://github.com/diplodoc-platform/transform/commit/e4aa941357e41232a7a0c8beb96632a50b258823))

## [4.8.1](https://github.com/diplodoc-platform/transform/compare/v4.8.0...v4.8.1) (2023-12-27)

### Bug Fixes

- revert pr338 && add cut w/ code test ([#358](https://github.com/diplodoc-platform/transform/issues/358)) ([b5449c2](https://github.com/diplodoc-platform/transform/commit/b5449c2f6e8c402cee98b7690a090bf2ade3985a))

## [4.8.0](https://github.com/diplodoc-platform/transform/compare/v4.7.3...v4.8.0) (2023-12-22)

### Features

- **plugins/terms:** rtl support ([#354](https://github.com/diplodoc-platform/transform/issues/354)) ([d2964aa](https://github.com/diplodoc-platform/transform/commit/d2964aa008d3675250fd4602008133650b54614a))

## [4.7.3](https://github.com/diplodoc-platform/transform/compare/v4.7.2...v4.7.3) (2023-12-18)

### Bug Fixes

- Update markdown-it ([24e817d](https://github.com/diplodoc-platform/transform/commit/24e817d7130df6992cd5770dacf86ad612bc35d5))
- Update markdownit ([d314ef5](https://github.com/diplodoc-platform/transform/commit/d314ef5ccdbe62ecb3725030dd2fed30cd525109))

## [4.7.2](https://github.com/diplodoc-platform/transform/compare/v4.7.1...v4.7.2) (2023-12-14)

### Bug Fixes

- block anchors export ([c331ea5](https://github.com/diplodoc-platform/transform/commit/c331ea5911c8453a98dc9c6b423b4e2f1bb96411))
- Update tabs extension ([c038799](https://github.com/diplodoc-platform/transform/commit/c0387998ca4bf4b1ee86bc140b6d4bfd5c360125))

## [4.7.1](https://github.com/diplodoc-platform/transform/compare/v4.7.0...v4.7.1) (2023-12-12)

### Bug Fixes

- cut plugin && add tests ([#338](https://github.com/diplodoc-platform/transform/issues/338)) ([ac31450](https://github.com/diplodoc-platform/transform/commit/ac3145030e12a7d6bd442015f6b23ab61c3d148e))
- **plugins/notes:** add map to yfm_note_close token ([ab04389](https://github.com/diplodoc-platform/transform/commit/ab04389e8c1d02bdbecf194c59abd8e516489f6d))

## [4.7.0](https://github.com/diplodoc-platform/transform/compare/v4.6.0...v4.7.0) (2023-12-11)

### Features

- add block anchor to default plugins ([f2a526c](https://github.com/diplodoc-platform/transform/commit/f2a526c7950972c7850953145bbcbaa5b11fd665))

### Bug Fixes

- don't import lodash global object ([#345](https://github.com/diplodoc-platform/transform/issues/345)) ([df59dd6](https://github.com/diplodoc-platform/transform/commit/df59dd62180fd05a4623e5007e2a3fd8c2a51250))

## [4.6.0](https://github.com/diplodoc-platform/transform/compare/v4.5.0...v4.6.0) (2023-12-04)

### Features

- **ImagesPlugin:** add `inlineSvg` option ([1c802ec](https://github.com/diplodoc-platform/transform/commit/1c802ec43f90783db73b5bf22235d4a8d1ee3de1))

## [4.5.0](https://github.com/diplodoc-platform/transform/compare/v4.4.0...v4.5.0) (2023-11-30)

### Features

- add plugin for detached anchors ([de87eca](https://github.com/diplodoc-platform/transform/commit/de87eca8d364c09160ed0fd64476aaf5c378fd33))
- match anchors within paragraphs ([19551c2](https://github.com/diplodoc-platform/transform/commit/19551c2ae69048d82b28c703f0cea93f20e9e7fb))

### Bug Fixes

- simplify match token check ([cb42b3f](https://github.com/diplodoc-platform/transform/commit/cb42b3f9c4cbd14da462b8e6b429b436f073841e))
- use hr instead of a tag ([0a70e2e](https://github.com/diplodoc-platform/transform/commit/0a70e2ee284c1fbca2efb169be77de8634451506))

## [4.4.0](https://github.com/diplodoc-platform/transform/compare/v4.3.1...v4.4.0) (2023-11-29)

### Features

- add content node to note ([#329](https://github.com/diplodoc-platform/transform/issues/329)) ([1cabde1](https://github.com/diplodoc-platform/transform/commit/1cabde18fca2b0bda68e10c57a5e4a3cd72fe02f))

### Bug Fixes

- correct nested ol indexing in firefox ([ff29282](https://github.com/diplodoc-platform/transform/commit/ff29282dbc2857bf55c4b8deebffb1a77ab9401b))

## [4.3.1](https://github.com/diplodoc-platform/transform/compare/v4.3.0...v4.3.1) (2023-11-23)

### Bug Fixes

- **plugins/table:** allow liquid variables with filters ([a24228e](https://github.com/diplodoc-platform/transform/commit/a24228ee3410fcbce9f8a25b6f3b102e8304f6b8))

## [4.3.0](https://github.com/diplodoc-platform/transform/compare/v4.2.1...v4.3.0) (2023-11-10)

### Features

- lint ([e3968e9](https://github.com/diplodoc-platform/transform/commit/e3968e91d55c503eed68a2fc7776624cc3d8f331))

### Bug Fixes

- add openapi variable ([a1b0045](https://github.com/diplodoc-platform/transform/commit/a1b004584664511b54fe69ec7c4807703b8b4e77))

## [4.2.1](https://github.com/diplodoc-platform/transform/compare/v4.2.0...v4.2.1) (2023-10-20)

### Bug Fixes

- setting 'display: none' style for closed cut ([#321](https://github.com/diplodoc-platform/transform/issues/321)) ([22831d0](https://github.com/diplodoc-platform/transform/commit/22831d04f9fd092baf42081a5a8b0e7a5962ca6f))

## [4.2.0](https://github.com/diplodoc-platform/transform/compare/v4.1.0...v4.2.0) (2023-10-18)

### Features

- add babel ([af5fbdc](https://github.com/diplodoc-platform/transform/commit/af5fbdc901d69ae9b7f0ab4b941f3fc5bd99866c))
- added print styles and js for plugins ([4bc6ad7](https://github.com/diplodoc-platform/transform/commit/4bc6ad7dd0e9060e748a8c267dc9793fbb95952f))
- bump node to 18 ([de1934f](https://github.com/diplodoc-platform/transform/commit/de1934f758659f1700a3d85a6b18cbc1ebdcd752))

### Bug Fixes

- bump node version in action ([80531b7](https://github.com/diplodoc-platform/transform/commit/80531b7ad9cfec4ee2d86c93ca839b24a8da9b66))

## [4.1.0](https://github.com/diplodoc-platform/transform/compare/v4.0.0...v4.1.0) (2023-09-29)

### Features

- update @diplodoc/tabs-extension to 2.0.12 ([48f2fc3](https://github.com/diplodoc-platform/transform/commit/48f2fc319c72066eb99341a454733de4b720b249))

## [4.0.0](https://github.com/yandex-cloud/yfm-transform/compare/v3.11.0...v4.0.0) (2023-09-22)

### ⚠ BREAKING CHANGES

- New term's linter
- Enabling `needToSanitizeHtml` by default

[Full changelog](https://github.com/yandex-cloud/yfm-transform/blob/92d350168d9c7d6707df0473b1b6e614fe19f702/CHANGELOG.diplodoc.md)

### Features

- @diplodoc/transform@v4 ([92d3501](https://github.com/yandex-cloud/yfm-transform/commit/92d350168d9c7d6707df0473b1b6e614fe19f702))

## [3.11.0](https://github.com/yandex-cloud/yfm-transform/compare/v3.10.3...v3.11.0) (2023-09-12)

### Features

- Update @diplodoc/tabs-extension ([#303](https://github.com/yandex-cloud/yfm-transform/issues/303)) ([5325f83](https://github.com/yandex-cloud/yfm-transform/commit/5325f83f1398a2cbd459e365310c606cce6d6344))

## [3.10.3](https://github.com/yandex-cloud/yfm-transform/compare/v3.10.2...v3.10.3) (2023-09-06)

### Bug Fixes

- call transformLink callback for absolute links ([#301](https://github.com/yandex-cloud/yfm-transform/issues/301)) ([3222f5f](https://github.com/yandex-cloud/yfm-transform/commit/3222f5fb1ac4a9da053ab1d6e05e5c21d31d9445))

## [3.10.2](https://github.com/yandex-cloud/yfm-transform/compare/v3.10.1...v3.10.2) (2023-09-04)

### Bug Fixes

- absolute links in included files ([cefe20a](https://github.com/yandex-cloud/yfm-transform/commit/cefe20af8a80827929fe36d2e85d5a9b56b3f701))

## [3.10.1](https://github.com/yandex-cloud/yfm-transform/compare/v3.10.0...v3.10.1) (2023-09-01)

### Bug Fixes

- table styles ([#297](https://github.com/yandex-cloud/yfm-transform/issues/297)) ([ea49cf2](https://github.com/yandex-cloud/yfm-transform/commit/ea49cf285616533e4d8be64c6596ee9dc44c84fd))

## [3.10.0](https://github.com/yandex-cloud/yfm-transform/compare/v3.9.1...v3.10.0) (2023-08-30)

### Features

- add `highlight.js@11` to `peerDependencies` ([#294](https://github.com/yandex-cloud/yfm-transform/issues/294)) ([d3c1869](https://github.com/yandex-cloud/yfm-transform/commit/d3c1869ded30cd0d62a29c86c324f1e0a7a4a4f5))

## [3.9.1](https://github.com/yandex-cloud/yfm-transform/compare/v3.9.0...v3.9.1) (2023-08-28)

### Bug Fixes

- thead tables' styles ([#292](https://github.com/yandex-cloud/yfm-transform/issues/292)) ([b49eb50](https://github.com/yandex-cloud/yfm-transform/commit/b49eb501a21e9bf8c914472cb68a6efd14ac74f8))

## [3.9.0](https://github.com/yandex-cloud/yfm-transform/compare/v3.8.5...v3.9.0) (2023-08-23)

### Features

- WIKI-19593: implementation of new table design ([#283](https://github.com/yandex-cloud/yfm-transform/issues/283)) ([c208540](https://github.com/yandex-cloud/yfm-transform/commit/c208540ce14d18a705e4f31469b4e291436a7550))

## [3.8.5](https://github.com/yandex-cloud/yfm-transform/compare/v3.8.4...v3.8.5) (2023-08-15)

### Bug Fixes

- Change runtime builder to esbuild ([e3f6cb0](https://github.com/yandex-cloud/yfm-transform/commit/e3f6cb0783a39ec333935b596e05f8ecb45b6af5))

## [3.8.4](https://github.com/yandex-cloud/yfm-transform/compare/v3.8.3...v3.8.4) (2023-08-14)

### Bug Fixes

- Fix tabs extension runtime import ([51f0323](https://github.com/yandex-cloud/yfm-transform/commit/51f03235320801382e25629fcd50d5baa541f4fe))

## [3.8.3](https://github.com/yandex-cloud/yfm-transform/compare/v3.8.2...v3.8.3) (2023-08-12)

### Bug Fixes

- **plugins/tabs:** update tabs extension version ([ddd2dc8](https://github.com/yandex-cloud/yfm-transform/commit/ddd2dc84ba181427811863303fcb75f9d814ff61))

## [3.8.2](https://github.com/yandex-cloud/yfm-transform/compare/v3.8.1...v3.8.2) (2023-08-10)

### Bug Fixes

- Fix tabs extension runtime import ([321006d](https://github.com/yandex-cloud/yfm-transform/commit/321006d0861ce480e6775dae681a5b2ee1f40008))

## [3.8.1](https://github.com/yandex-cloud/yfm-transform/compare/v3.8.0...v3.8.1) (2023-08-10)

### Bug Fixes

- **tabs-extension:** preserve tab items markup ([364ce16](https://github.com/yandex-cloud/yfm-transform/commit/364ce16c854898397c8a1f77d58c162a59ba13f6))

## [3.8.0](https://github.com/yandex-cloud/yfm-transform/compare/v3.7.0...v3.8.0) (2023-08-09)

### Features

- Update @diplodoc/tabs-extension version ([#268](https://github.com/yandex-cloud/yfm-transform/issues/268)) ([51a4ed2](https://github.com/yandex-cloud/yfm-transform/commit/51a4ed251904db640f7b98638b8e924cb849ab2e))

## [3.7.0](https://github.com/yandex-cloud/yfm-transform/compare/v3.6.1...v3.7.0) (2023-08-07)

### Features

- raise tabs-extension npm version ([#264](https://github.com/yandex-cloud/yfm-transform/issues/264)) ([a7954bf](https://github.com/yandex-cloud/yfm-transform/commit/a7954bf9280c09e05dc26023951a7e4a120656b7))

## [3.6.1](https://github.com/yandex-cloud/yfm-transform/compare/v3.6.0...v3.6.1) (2023-08-03)

### Bug Fixes

- include @diplodoc/tabs-extension css ([#261](https://github.com/yandex-cloud/yfm-transform/issues/261)) ([c2a604a](https://github.com/yandex-cloud/yfm-transform/commit/c2a604ae0186cd00c7b4286b15bbbcb246c06a81))

## [3.6.0](https://github.com/yandex-cloud/yfm-transform/compare/v3.5.0...v3.6.0) (2023-08-03)

### Features

- Update @diplodoc/tabs-extension ([#259](https://github.com/yandex-cloud/yfm-transform/issues/259)) ([4a39991](https://github.com/yandex-cloud/yfm-transform/commit/4a3999144104c331786bbcbd62e8d4f02b9218f3))

## [3.5.0](https://github.com/yandex-cloud/yfm-transform/compare/v3.4.0...v3.5.0) (2023-07-31)

### Features

- **tabs:** Start using @diplodoc/tabs-extension ([#257](https://github.com/yandex-cloud/yfm-transform/issues/257)) ([66b7f18](https://github.com/yandex-cloud/yfm-transform/commit/66b7f18a6ac98a1de6291721039dc9106b691243))

## [3.4.0](https://github.com/yandex-cloud/yfm-transform/compare/v3.3.2...v3.4.0) (2023-07-27)

### Features

- **anchors:** Add anchors to headings in table ([feef516](https://github.com/yandex-cloud/yfm-transform/commit/feef516683ae309dd96ee25c9ee7d91cb30cf07e))
- **diplodoc/term:** new terms ([9bf89ef](https://github.com/yandex-cloud/yfm-transform/commit/9bf89ef825d7f79c7bfacd77925a09b7b2e504ab))

### Bug Fixes

- link breaks anchored header since version ([6611151](https://github.com/yandex-cloud/yfm-transform/commit/66111515337dd396f9ad7255462173c01e86a9a5)), closes [#253](https://github.com/yandex-cloud/yfm-transform/issues/253)

## [3.3.2](https://github.com/yandex-cloud/yfm-transform/compare/v3.3.1...v3.3.2) (2023-07-12)

### Bug Fixes

- **plugins/table:** line map for table, table cell close tokens ([9600b7f](https://github.com/yandex-cloud/yfm-transform/commit/9600b7f8e22226be68dcbe570422c4c0b4a3abf5))

## [3.3.1](https://github.com/yandex-cloud/yfm-transform/compare/v3.3.0...v3.3.1) (2023-07-07)

### Bug Fixes

- **heading:** Double text in mini-toc ([2d0a700](https://github.com/yandex-cloud/yfm-transform/commit/2d0a7007c49c2de361ac6f9188fe417083cf8ae7))

## [3.3.0](https://github.com/yandex-cloud/yfm-transform/compare/v3.2.0...v3.3.0) (2023-07-07)

### Features

- **anchors:** Revert rel=nofollow and add invisible title for anchor links ([8ea800d](https://github.com/yandex-cloud/yfm-transform/commit/8ea800d0a630ecd3a765bed493e13cf766c53912))
- **cut:** decrease z-index of cut open/close icon ([39b5e38](https://github.com/yandex-cloud/yfm-transform/commit/39b5e380e35c002e548929942404053aaeaaa91e))

## [3.2.0](https://github.com/yandex-cloud/yfm-transform/compare/v3.1.3...v3.2.0) (2023-07-05)

### Features

- **anchors:** Add rel=nofollow for anchor links ([cb0efae](https://github.com/yandex-cloud/yfm-transform/commit/cb0efae167721d81d966137baa7f3f5f85a75ae7))

## [3.1.3](https://github.com/yandex-cloud/yfm-transform/compare/v3.1.2...v3.1.3) (2023-06-30)

### Bug Fixes

- **plugins/tabs:** save line mapping for tabs ([3e695db](https://github.com/yandex-cloud/yfm-transform/commit/3e695db020fc6a02f0ca35e8d150e0f085d511b4))

## [3.1.2](https://github.com/yandex-cloud/yfm-transform/compare/v3.1.1...v3.1.2) (2023-06-21)

### Bug Fixes

- **changelog:** date is not required ([#235](https://github.com/yandex-cloud/yfm-transform/issues/235)) ([b7b1c4d](https://github.com/yandex-cloud/yfm-transform/commit/b7b1c4dec78a5f0d64496ba182af3990412e2652))
- **liquid:** move code indexes from global scope ([c877c48](https://github.com/yandex-cloud/yfm-transform/commit/c877c489745738031bba9ad8dbca38a5790815b4))

## [3.1.1](https://github.com/yandex-cloud/yfm-transform/compare/v3.1.0...v3.1.1) (2023-06-14)

### Bug Fixes

- **plugins/checkbox:** preserve line mapping ([9ccee18](https://github.com/yandex-cloud/yfm-transform/commit/9ccee1834ccd7203f0528330c7d3498cd61558ea))

## [3.1.0](https://github.com/yandex-cloud/yfm-transform/compare/v3.0.3...v3.1.0) (2023-06-01)

### Features

- **changelog:** add support for changelog blocks ([#226](https://github.com/yandex-cloud/yfm-transform/issues/226)) ([8f5670b](https://github.com/yandex-cloud/yfm-transform/commit/8f5670bf4559f26cb9c88153089706d8163cef9b))

## [3.0.3](https://github.com/yandex-cloud/yfm-transform/compare/v3.0.2...v3.0.3) (2023-05-30)

### Bug Fixes

- **plugins/cuts:** preserve line mapping ([9eb93f9](https://github.com/yandex-cloud/yfm-transform/commit/9eb93f998fd21818ccf427799e39e1d5707f9e95))

## [3.0.2](https://github.com/yandex-cloud/yfm-transform/compare/v3.0.1...v3.0.2) (2023-05-23)

### Bug Fixes

- fonts ([2a0adfe](https://github.com/yandex-cloud/yfm-transform/commit/2a0adfef1078bae37d5cc228beff6a4ecb6f32f4))

## [3.0.1](https://github.com/yandex-cloud/yfm-transform/compare/v3.0.0...v3.0.1) (2023-05-22)

### Bug Fixes

- **plugins/notes:** preserve line mapping ([29e4c5c](https://github.com/yandex-cloud/yfm-transform/commit/29e4c5c997d4a6933ac8330490f5bf9c07a9e3f1))

## [3.0.0](https://github.com/yandex-cloud/yfm-transform/compare/v2.18.3...v3.0.0) (2023-05-10)

### ⚠ BREAKING CHANGES

- font from variable

### Bug Fixes

- font from variable ([fed80ee](https://github.com/yandex-cloud/yfm-transform/commit/fed80ee7caed028330f6460cb05845b7d34ba689))

## [2.18.3](https://github.com/yandex-cloud/yfm-transform/compare/v2.18.2...v2.18.3) (2023-04-20)

### Bug Fixes

- Mark highlight.js as optional dependency ([cc24703](https://github.com/yandex-cloud/yfm-transform/commit/cc2470331f69abb7aa906a581ec0fd34ae63e13c))

## [2.18.2](https://github.com/yandex-cloud/yfm-transform/compare/v2.18.1...v2.18.2) (2023-04-19)

### Bug Fixes

- Make env.meta writeable ([f6540bd](https://github.com/yandex-cloud/yfm-transform/commit/f6540bd8578cc197c4cb4c5ee5e42ea5da97da13))

## [2.18.1](https://github.com/yandex-cloud/yfm-transform/compare/v2.18.0...v2.18.1) (2023-04-14)

### Bug Fixes

- **cut:** fix inline markup parsing in cut title ([d24413f](https://github.com/yandex-cloud/yfm-transform/commit/d24413f0398217a2793990bfffc9f8d205d38033))
- **сheckbox:** fix inline markup parsing in the checkbox label ([ffa65a5](https://github.com/yandex-cloud/yfm-transform/commit/ffa65a5fae956267b57fea34ad1cc38fb132b118))

## [2.18.0](https://github.com/yandex-cloud/yfm-transform/compare/v2.17.0...v2.18.0) (2023-04-06)

### Features

- **sanitize:** allow 'allow' iframe attribute ([#214](https://github.com/yandex-cloud/yfm-transform/issues/214)) ([70d79b6](https://github.com/yandex-cloud/yfm-transform/commit/70d79b6e426d7e42d3bb9a422971e5b7fbb037fd))

## [2.17.0](https://github.com/yandex-cloud/yfm-transform/compare/v2.16.4...v2.17.0) (2023-04-03)

### Features

- **md:** Refactor transform index ([7df96ac](https://github.com/yandex-cloud/yfm-transform/commit/7df96ac626918ff21167dfce6daf9cf834d934d8))

### Bug Fixes

- wrap tab list on small screens ([#213](https://github.com/yandex-cloud/yfm-transform/issues/213)) ([cfb847e](https://github.com/yandex-cloud/yfm-transform/commit/cfb847edc752701829d3369d7c4c8889d7e11f93))

## [2.16.4](https://github.com/yandex-cloud/yfm-transform/compare/v2.16.3...v2.16.4) (2023-02-13)

### Bug Fixes

- **liquid:** Add missed `contains` operator ([130c021](https://github.com/yandex-cloud/yfm-transform/commit/130c0210058edb3d49f77d42e05ddbbb0a5770c2))
- **liquid:** Process large fence blocks ([0e97260](https://github.com/yandex-cloud/yfm-transform/commit/0e97260b32d995682112bf5f6339be1dd621fe59))

## [2.16.3](https://github.com/yandex-cloud/yfm-transform/compare/v2.16.2...v2.16.3) (2023-01-26)

### Bug Fixes

- fix sanitize-html package version ([#203](https://github.com/yandex-cloud/yfm-transform/issues/203)) ([3199c53](https://github.com/yandex-cloud/yfm-transform/commit/3199c533dfa9bae149d65ffee11c15ea7d6e266b))

## [2.16.2](https://github.com/yandex-cloud/yfm-transform/compare/v2.16.1...v2.16.2) (2022-11-30)

### Bug Fixes

- **include:** passing conditionsInCode through pluginOptions ([dfa986f](https://github.com/yandex-cloud/yfm-transform/commit/dfa986f50ab8bd380a04c81ab1444e5419c4d7ef))

## [2.16.1](https://github.com/yandex-cloud/yfm-transform/compare/v2.16.0...v2.16.1) (2022-11-29)

### Bug Fixes

- **include:** support paths with sharp symbol ([a19bd3c](https://github.com/yandex-cloud/yfm-transform/commit/a19bd3c971f268d887527912c8bf833d78c09683))

## [2.16.0](https://github.com/yandex-cloud/yfm-transform/compare/v2.15.0...v2.16.0) (2022-11-08)

### Features

- **checkbox:** add support for inline markup in checkbox label ([#194](https://github.com/yandex-cloud/yfm-transform/issues/194)) ([7582017](https://github.com/yandex-cloud/yfm-transform/commit/7582017ffb9d4f5befb0872af811d4453d629ee0))

### Bug Fixes

- include src folder for sourcemaps ([e0c831d](https://github.com/yandex-cloud/yfm-transform/commit/e0c831d80b5232c4c301c10d54014927c3576627))

## [2.15.0](https://github.com/yandex-cloud/yfm-transform/compare/v2.14.2...v2.15.0) (2022-11-02)

### Features

- add linkifyTlds option ([951fd7f](https://github.com/yandex-cloud/yfm-transform/commit/951fd7fbb8f6926dd3cd8256da927f00b1786b36))

### Bug Fixes

- add conditionsInCode and test ([00b5111](https://github.com/yandex-cloud/yfm-transform/commit/00b51112340522584cd62f43ae1baa445588dd83))
- sup,sub line-height ([291fac7](https://github.com/yandex-cloud/yfm-transform/commit/291fac711eb94847a712da79b5631952ed8af977))
- update test ([473d04a](https://github.com/yandex-cloud/yfm-transform/commit/473d04aa3140231fb7bcd9c3d6eac2a85b0839a2))

## [2.14.2](https://github.com/yandex-cloud/yfm-transform/compare/v2.14.1...v2.14.2) (2022-10-10)

### Bug Fixes

- **checkbox:** fix input and label alignment ([#186](https://github.com/yandex-cloud/yfm-transform/issues/186)) ([dbe772d](https://github.com/yandex-cloud/yfm-transform/commit/dbe772d74a5b2a605e6b4b08a66885fcd250374d))
- **checkbox:** make checkboxes non-editable ([#184](https://github.com/yandex-cloud/yfm-transform/issues/184)) ([097529f](https://github.com/yandex-cloud/yfm-transform/commit/097529f5aaa3a7f97ba88c2a8b8d4c78a7af9a1f))

## [2.14.1](https://github.com/yandex-cloud/yfm-transform/compare/v2.14.0...v2.14.1) (2022-09-20)

### Bug Fixes

- **term:** custom header top coordinate ([#182](https://github.com/yandex-cloud/yfm-transform/issues/182)) ([8ebd61f](https://github.com/yandex-cloud/yfm-transform/commit/8ebd61f8c1388f42071427ac3c334a37e7ee88d6))

## [2.14.0](https://github.com/yandex-cloud/yfm-transform/compare/v2.13.0...v2.14.0) (2022-09-15)

### Features

- add html sanitizing [DOCSTOOLS-1350] ([#177](https://github.com/yandex-cloud/yfm-transform/issues/177)) ([634f7f8](https://github.com/yandex-cloud/yfm-transform/commit/634f7f80ceaac8c996aed33d6c2005ecb1c935a4))

## [2.13.0](https://github.com/yandex-cloud/yfm-transform/compare/v2.12.0...v2.13.0) (2022-09-13)

### Features

- Add term syntax DOCSTOOLS-1268 ([#172](https://github.com/yandex-cloud/yfm-transform/issues/172)) ([ddfb30b](https://github.com/yandex-cloud/yfm-transform/commit/ddfb30b08c823cececb385416e1d7b649298c5f2))

## [2.12.0](https://github.com/yandex-cloud/yfm-transform/compare/v2.11.1...v2.12.0) (2022-09-08)

### Features

- Enable imsize by default ([a77710f](https://github.com/yandex-cloud/yfm-transform/commit/a77710f6116a31462966ea466568bd48ab9dd80f))

## [2.11.1](https://github.com/yandex-cloud/yfm-transform/compare/v2.11.0...v2.11.1) (2022-09-07)

### Bug Fixes

- **cut:** add title search inside path ([8966384](https://github.com/yandex-cloud/yfm-transform/commit/8966384375962bf61f08c083f9b0752aac49d8b2))

## [2.11.0](https://github.com/yandex-cloud/yfm-transform/compare/v2.10.5...v2.11.0) (2022-08-22)

### Features

- **note:** allow inline formatting in note title ([2a8bc0f](https://github.com/yandex-cloud/yfm-transform/commit/2a8bc0fe796509440d0b6672ac7c14179992cafc))

## [2.10.5](https://github.com/yandex-cloud/yfm-transform/compare/v2.10.4...v2.10.5) (2022-08-17)

### Bug Fixes

- Update major dependencies ([1687c59](https://github.com/yandex-cloud/yfm-transform/commit/1687c595a2f5fe41d8c1d718c6b128a621c5f614))

## [2.10.4](https://github.com/yandex-cloud/yfm-transform/compare/v2.10.3...v2.10.4) (2022-08-17)

### Bug Fixes

- Minor update dependencies ([20ba740](https://github.com/yandex-cloud/yfm-transform/commit/20ba7406eed7068384c661d6159b96b75d9791f7))

## [2.10.1](https://github.com/yandex-cloud/yfm-transform/compare/v2.10.0...v2.10.1) (2022-08-16)

### Bug Fixes

- Add autorelease ([a946626](https://github.com/yandex-cloud/yfm-transform/commit/a946626804f76afc9e1fe7fbd472931df24e73e1))
- Fix autorelease ([2d6bcf7](https://github.com/yandex-cloud/yfm-transform/commit/2d6bcf75ee8c38ed9c913c03eb92dc844fb2beae))
