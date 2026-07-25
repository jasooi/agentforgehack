# Visitor Campaign Localization

This context describes how a tourism-facing business in Japan turns trusted source material into market-specific promotional assets without changing the underlying business facts. The hackathon demo uses a traditional-craft workshop provider in Kyoto, but business eligibility is not limited to that category or location.

## Language

**Business Profile**:
The business identity and trusted operating information supplied during onboarding, including its name, category, location, hours, and other stable details.
_Avoid_: Account, prompt context, business metadata

**Source Post**:
The Japanese promotional copy and image supplied as the creative basis for a localization request.
_Avoid_: Original campaign, upload, Japanese campaign

**Campaign Details**:
The booking URL and any optional product, offer, or event facts that apply to one localization request.
_Avoid_: Business Profile, campaign metadata

**Campaign Pack**:
A reviewable, downloadable set of localized copy, one or more Campaign Visuals, a short market rationale, and an Evidence Report for one Campaign Target.
_Avoid_: Post, translation, campaign

**Trusted Fact**:
Information explicitly supplied or confirmed by the business through its Business Profile or Campaign Details. Localization may change how a Trusted Fact is presented but not its meaning.
_Avoid_: Generated fact, model knowledge

**Campaign Target**:
The fixed pairing of a visitor market and its intended publishing platform. The MVP Campaign Targets are China–RedNote and Singapore–Instagram.
_Avoid_: Locale, language, audience

**Localization Request**:
One request to transform a Source Post and Campaign Details into a Campaign Pack for exactly one selected Campaign Target.
_Avoid_: Job, campaign, generation

**Visitor Audience**:
Independent leisure travelers from mainland China or Singapore who are considering bookable cultural experiences in Kyoto. Age, gender, and income characteristics are not assumed without Market Evidence.
_Avoid_: Foreigners, tourists, overseas audience

**Market Evidence**:
A live-retrieved source item used to understand a Campaign Target, retaining its source link or identifier and retrieval time. RedNote ranking and hot-search data are preferred Market Evidence when available.
_Avoid_: Trend, recommendation, model knowledge

**Market Signal**:
An evidence-backed inference about what currently attracts or informs visitors in a Campaign Target.
_Avoid_: Market Evidence, fact, trend claim

**Evidence Report**:
The reviewable record of Market Evidence and the Market Signals derived from it for a localization request.
_Avoid_: Research output, citations, market comparison

**Campaign Visual**:
A market-specific visual composition derived from the Source Post image without replacing or inventing what the image depicts. A Campaign Pack may contain multiple Campaign Visuals arranged as a carousel.
_Avoid_: Generated image, edited photo, media
