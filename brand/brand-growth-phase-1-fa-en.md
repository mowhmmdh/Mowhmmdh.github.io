# Brand Growth — Phase 1 Foundation
# بنیاد توسعه برند شخصی — فاز اول

**Owner / مالک:** Mohammad Hossein Asgari Somarin — محمدحسین عسگری ثمرین  
**Primary website / وب‌سایت:** https://mowhmmdh.github.io/  
**LinkedIn / لینکدین:** https://www.linkedin.com/in/mohammadhosseinasgari/  
**GitHub / گیت‌هاب:** https://github.com/mowhmmdh  
**Brand / برند:** VinTech  
**Languages / زبان‌ها:** Persian (fa-IR) + English (en)

---

## 1. هدف و جایگاه برند / Brand objective and positioning

**فارسی:** ساخت یک حضور حرفه‌ای قابل اعتماد که هم‌زمان سه هدف را پشتیبانی کند: اعتبار تخصصی و فرصت‌های شغلی بین‌المللی، جذب مشتری و توسعه VinTech، و شناخته‌شدن به‌عنوان متخصص شبکه، زیرساخت و امنیت IT.

**English:** Build a credible professional presence that supports three goals: professional credibility and international career opportunities, qualified client acquisition and VinTech growth, and recognition in network engineering, infrastructure and IT security.

### Positioning statement

**FA:** محمدحسین عسگری ثمرین در حوزه شبکه و زیرساخت IT فعالیت می‌کند و بر عیب‌یابی مبتنی بر شواهد، امنیت زیرساخت، مدیریت سیستم‌ها و عملیات قابل اتکا تمرکز دارد.

**EN:** Mohammad Hossein Asgari Somarin focuses on network and IT infrastructure, evidence-based troubleshooting, infrastructure security, systems administration and reliable IT operations.

> Important: Do not describe the owner as a senior architect, penetration tester, cloud engineer, certified specialist, or any other unverified title. Do not invent years of experience, employers, customers, metrics, certifications, testimonials or project outcomes.

---

## 2. مخاطبان / Audiences

1. **Employers and recruiters:** need a clear skills map, verifiable work samples, concise professional background and contact path.
2. **Potential clients:** need clearly scoped services, practical explanations, trust signals and a low-friction inquiry path.
3. **Technical peers and learners:** need accurate tutorials, reproducible examples, limitations, references and lessons learned.

---

## 3. Message architecture / ستون‌های پیام

| Pillar | فارسی | English |
|---|---|---|
| Network engineering | طراحی، نگهداری و عیب‌یابی شبکه | Network design, operations and troubleshooting |
| Systems & infrastructure | Linux، Windows Server، Active Directory و سرویس‌های زیرساختی | Linux, Windows Server, Active Directory and infrastructure services |
| Infrastructure security | Hardening، segmentation، access control و logging | Hardening, segmentation, access control and logging |
| IT operations | Monitoring، incident handling، documentation و support | Monitoring, incident handling, documentation and support |
| Engineering method | Evidence → Hypothesis → Test → Validate → Document | Evidence → Hypothesis → Test → Validate → Document |

### Editorial voice

- Clear, practical, technically precise and calm.
- Explain the problem before introducing tools.
- Separate facts, assumptions, recommendations and environment-specific caveats.
- Include commands only when tested or clearly labeled as examples.
- Link to authoritative documentation.
- Prefer diagrams, checklists and short reproducible labs.
- No sensational security claims or fabricated social proof.

---

## 4. Website audit — first findings / یافته‌های اولیه ممیزی سایت

The following observations were made from the repository's current public pages and should be validated as part of implementation:

1. The homepage already has a coherent dark technical identity, Persian/English routes, expertise sections, case-study links, article navigation, canonical metadata, Open Graph and Person/WebSite structured data.
2. The technical knowledge base is substantial. The Persian blog listing covers DHCP Snooping/DAI, VLANs, network hardening, DNS, Active Directory, troubleshooting and infrastructure security. English routes also exist.
3. `linkedin.html` currently lists four post summaries with relative ages and the same generic profile URL as each destination. This makes individual posts hard to verify. Replace with exact post URLs and absolute dates only after the owner confirms the source links, or label the page clearly as an editorial archive and remove unsupported relative dates.
4. `feed.xml` lists fewer items than the blog index. Establish one source of truth for article metadata, then generate the RSS feed from the full published article list.
5. `sitemap.xml` includes many routes, but last-modified values appear older than the current project date. Update lastmod only from actual repository modification/deployment dates; never set all pages to today's date as an SEO trick.
6. Verify all `hreflang` pairs. In particular, the case-study routes appear to have shared Persian paths; ensure each language URL has a valid equivalent, or omit alternate markup when there is no equivalent.
7. Verify every page linked from English navigation exists and uses English content, language metadata, canonical URLs and correct structured data.
8. Review repeated meta tags, duplicate stylesheet inclusions, duplicate icon declarations and inline CSS. Consolidate only after visual regression checks.
9. Review the expertise percentage-like bars on the homepage. Unless these represent a documented assessment, replace them with neutral capability tags; percentages can imply measured proficiency without evidence.
10. Check image alt text, image dimensions, lazy loading, keyboard focus, contrast, reduced-motion behavior and mobile navigation.

### Suggested order

- P0: broken links, incorrect identity/profile URLs, missing post destinations, invalid language alternates, security/privacy exposure.
- P1: content accuracy, duplicated/weak articles, RSS and sitemap automation, structured data consistency.
- P2: accessibility, performance, responsive polish and design refinement.
- P3: analytics, conversion events, Search Console review and ongoing editorial cadence.

---

## 5. LinkedIn profile recommendations / پیشنهادهای لینکدین

### Headline — recommended draft

**EN:** Network & Infrastructure | IT Operations | Windows Server & Linux | Network Security & Hardening | Evidence-Based Troubleshooting

**FA:** شبکه و زیرساخت IT | عملیات فناوری اطلاعات | Windows Server و Linux | امنیت و Hardening شبکه | عیب‌یابی مبتنی بر شواهد

Use the English headline if the target audience is international; use the Persian version if the profile is primarily aimed at local employers and clients. A bilingual headline can be tested, but avoid keyword stuffing.

### About — English draft

I work across network and IT infrastructure, systems administration, infrastructure security and day-to-day IT operations.

My technical interests include network troubleshooting, Windows Server and Active Directory, Linux services, DNS/DHCP, network segmentation, hardening, monitoring and technical documentation.

I approach technical problems methodically: establish scope and baseline, collect evidence, form a testable hypothesis, make controlled changes, validate the result and document the outcome.

I use this profile to share practical technical notes, learning projects and documented work. Public case studies are sanitized to protect confidential infrastructure and organizational information.

**Areas of focus:** Network Engineering · IT Infrastructure · Windows Server · Linux · Network Security · Hardening · IT Operations · Troubleshooting

Website: https://mowhmmdh.github.io/  
GitHub: https://github.com/mowhmmdh

### About — Persian draft

در حوزه شبکه و زیرساخت فناوری اطلاعات، مدیریت سیستم‌ها، امنیت زیرساخت و عملیات روزمره IT فعالیت و مطالعه می‌کنم.

علاقه‌مندی‌ها و زمینه‌های فنی من شامل عیب‌یابی شبکه، Windows Server و Active Directory، سرویس‌های Linux، DNS/DHCP، تقسیم‌بندی شبکه، Hardening، Monitoring و مستندسازی فنی است.

در مواجهه با مسئله فنی، ابتدا محدوده و وضعیت پایه را مشخص می‌کنم؛ سپس شواهد را جمع‌آوری، فرضیه قابل‌آزمایش تدوین، تغییر کنترل‌شده اعمال و نتیجه را اعتبارسنجی و مستند می‌کنم.

در این صفحه یادداشت‌های فنی، پروژه‌های آموزشی و خروجی‌های قابل انتشار را به اشتراک می‌گذارم. مطالعات موردی عمومی با رعایت محرمانگی و حذف اطلاعات حساس ارائه می‌شوند.

**حوزه‌های تمرکز:** مهندسی شبکه، زیرساخت IT، Windows Server، Linux، امنیت شبکه، Hardening، عملیات IT و عیب‌یابی

وب‌سایت: https://mowhmmdh.github.io/  
گیت‌هاب: https://github.com/mowhmmdh

### Featured section

Recommended order:
1. Personal website / technical authority hub.
2. One strongest verified case study.
3. GitHub repositories with readable READMEs.
4. One high-quality technical article.
5. VinTech services page (for client acquisition).

Do not add all links at once if the assets are not yet polished.

### Experience and credentials

Do not rewrite roles, dates, employers, certificates or education without the owner's source material. Request a factual CV or LinkedIn PDF before making these sections stronger.

---

## 6. First 8-week content plan / تقویم محتوایی ۸ هفته‌ای

Cadence: 2–3 LinkedIn posts per week, one substantial bilingual website article every 1–2 weeks, and one monthly case study or lab report. Start with a sustainable cadence and review engagement and quality before increasing volume.

| Week | Website article / مقاله سایت | LinkedIn angle / محور لینکدین |
|---|---|---|
| 1 | A repeatable network troubleshooting workflow / روش مرحله‌به‌مرحله عیب‌یابی شبکه | Why evidence comes before configuration changes / چرا قبل از تغییر تنظیمات باید شواهد جمع کرد |
| 2 | VLAN vs subnet: design, boundaries and common mistakes / تفاوت VLAN و Subnet | A small segmentation design example / نمونه کوچک طراحی Segmentation |
| 3 | DHCP Snooping and DAI deployment checklist / چک‌لیست پیاده‌سازی DHCP Snooping و DAI | Trusted ports and validation pitfalls / نکات Trusted Port و اعتبارسنجی |
| 4 | DNS troubleshooting in Windows environments / عیب‌یابی DNS در محیط ویندوز | DNS symptoms that are often misdiagnosed / خطاهای رایج در تشخیص DNS |
| 5 | Active Directory security baseline / خط پایه امنیت Active Directory | Least privilege and admin account separation / حداقل دسترسی و تفکیک حساب مدیر |
| 6 | Linux server hardening: practical baseline / خط پایه Hardening سرور لینوکس | Small controls that reduce exposure / کنترل‌های کوچک برای کاهش سطح حمله |
| 7 | Network monitoring: signals, thresholds and alert fatigue / مانیتورینگ شبکه | What should generate an alert? / چه چیزی باید هشدار ایجاد کند؟ |
| 8 | Backup restore testing and operational readiness / تست بازیابی Backup و آمادگی عملیاتی | A backup is not proven until restore is tested / Backup بدون تست Restore اثبات نشده است |

### Repeatable post formats

- **Field note:** a short lesson, context, what was checked, what changed, caveat.
- **Mini-diagram:** one network concept explained visually.
- **Checklist:** 5–7 practical checks with documentation links.
- **Lab note:** topology, versions, commands, expected output, cleanup and limitations.
- **Case-study excerpt:** sanitized problem → evidence → test → result; publish only when the owner confirms the work and outcome.

---

## 7. Ready-to-review LinkedIn posts / پیش‌نویس پست‌های آماده بازبینی

### Post 1 — Evidence before changes

**FA**

در عیب‌یابی شبکه، اولین واکنش نباید تغییر تنظیمات باشد.

قبل از هر تغییر، چند سؤال ساده می‌تواند مسیر بررسی را دقیق‌تر کند:

1. مشکل دقیقاً از چه زمانی شروع شده؟
2. چه کاربران یا سرویس‌هایی تحت تأثیر هستند؟
3. آیا مسئله در یک VLAN، یک subnet یا کل شبکه دیده می‌شود؟
4. وضعیت IP، Gateway، DNS و مسیر ارتباطی چیست؟
5. چه تغییری درست قبل از شروع مشکل انجام شده است؟

ثبت وضعیت اولیه، بررسی را قابل تکرار می‌کند و احتمال ایجاد مشکل دوم هنگام رفع مشکل اول را کاهش می‌دهد.

روش پیشنهادی من:
**Scope → Baseline → Evidence → Hypothesis → Test → Validate → Document**

در زیرساخت، تغییر سریع همیشه به معنی حل سریع نیست.

#NetworkEngineering #Troubleshooting #ITInfrastructure #Networking

**EN**

In network troubleshooting, changing configuration should not be the first reaction.

Before making a change, establish a clear baseline:

1. When did the issue start?
2. Which users or services are affected?
3. Is the scope limited to one VLAN, one subnet, or the wider network?
4. What do the IP, gateway, DNS and path checks show?
5. What changed shortly before the incident?

A recorded baseline makes troubleshooting repeatable and reduces the risk of creating a second problem while fixing the first.

A practical workflow:
**Scope → Baseline → Evidence → Hypothesis → Test → Validate → Document**

In infrastructure operations, a fast change is not necessarily a fast resolution.

#NetworkEngineering #Troubleshooting #ITInfrastructure #Networking

**Editorial note:** educational workflow post; not a claim that a specific incident was handled by the author.

### Post 2 — VLAN and security

**FA**

VLAN به‌تنهایی معادل امنیت شبکه نیست.

VLANها Broadcast Domain را جدا می‌کنند، اما اگر ارتباط بین VLANها بدون سیاست مشخص مسیریابی شود، جداسازی منطقی به‌تنهایی مانع دسترسی غیرمجاز نخواهد شد.

یک طراحی قابل دفاع باید این موارد را کنار هم ببیند:

- مرزبندی روشن برای کاربران، سرورها، مدیریت و تجهیزات مهم
- سیاست ارتباطی صریح بین VLANها
- کنترل دسترسی در لایه مناسب
- مانیتورینگ و ثبت رویدادها
- مستندسازی و بازبینی دوره‌ای Ruleها

Segmentation زمانی ارزش امنیتی پیدا می‌کند که مسیرهای مجاز و غیرمجاز واقعاً کنترل و آزمایش شوند.

#VLAN #NetworkSecurity #Segmentation #Infrastructure

**EN**

A VLAN is not, by itself, a complete network security boundary.

VLANs separate broadcast domains. But when inter-VLAN routing is broadly permitted, logical separation alone does not prevent unauthorized access.

A defensible design combines:

- Clear zones for users, servers, management and critical devices
- Explicit inter-VLAN communication policies
- Access controls at the appropriate layer
- Monitoring and event logging
- Documentation and periodic rule reviews

Segmentation becomes a meaningful security control when allowed and denied paths are deliberately enforced and tested.

#VLAN #NetworkSecurity #Segmentation #Infrastructure

**Editorial note:** general technical explanation; validate examples against the target platform and network design.

### Post 3 — Backup and restore

**FA**

داشتن Backup به معنی آمادگی برای بازیابی نیست.

تا زمانی که Restore آزمایش نشده باشد، فقط می‌دانیم داده‌ای در جایی ذخیره شده است؛ نه اینکه در زمان بحران واقعاً قابل بازیابی خواهد بود.

برای ارزیابی یک فرآیند Backup، این موارد را بررسی کنید:

- محدوده داده‌ها و سرویس‌های تحت پوشش
- زمان‌بندی و مدت نگهداری نسخه‌ها
- جداسازی نسخه پشتیبان از محیط اصلی
- کنترل دسترسی و حفاظت در برابر حذف یا رمزگذاری مخرب
- تست دوره‌ای Restore
- ثبت زمان بازیابی و میزان داده قابل از دست رفتن

دو معیار مهم:
**RTO**: چه مدت زمان برای بازگرداندن سرویس قابل قبول است؟
**RPO**: چه میزان از داده‌های اخیر را می‌توان از دست داد؟

Backup موفق، Backupی است که بازیابی آن نیز آزموده شده باشد.

#Backup #DisasterRecovery #ITOperations #Infrastructure

**EN**

Having a backup does not automatically mean being ready to recover.

Until a restore has been tested, you only know that data was stored somewhere—not that it can be recovered when needed.

A useful backup review should cover:

- Which data and services are protected
- Backup frequency and retention
- Separation from the production environment
- Access control and protection against destructive changes
- Regular restore testing
- Measured recovery time and data loss

Two important measures:
**RTO:** How long can the service remain unavailable?
**RPO:** How much recent data can the organization afford to lose?

A backup strategy is only credible when recovery has been tested.

#Backup #DisasterRecovery #ITOperations #Infrastructure

**Editorial note:** educational post; do not imply that the author has delivered a specific recovery project unless documented.

---

## 8. Bilingual website content standards

Each article should include:
- One clear search intent and one primary keyword.
- A concise, accurate title and meta description.
- A useful introduction that states the practical problem.
- Prerequisites, environment assumptions and version notes.
- Step-by-step explanation.
- Validation and rollback or recovery considerations where applicable.
- Common failure modes and troubleshooting.
- Security and confidentiality notes.
- Links to primary documentation.
- Related internal articles and a clear next step.
- A parallel English version when it can be translated with technical accuracy.

Avoid thin translated duplicates. English pages should be localized for terminology, readability and search intent while preserving technical meaning.

---

## 9. Metrics / سنجه‌های ارزیابی

Review monthly:
- Search Console impressions, clicks, queries and indexing status.
- Organic traffic to authority, project and service pages.
- Click-through rate from portfolio to LinkedIn/GitHub/contact.
- LinkedIn relevant profile views, search appearances and qualified inbound conversations.
- Article engagement: scroll depth where lawfully measured, useful feedback, references and corrections.
- Number of reproducible examples and verified case studies published.

Do not optimize for follower count alone. Track qualified opportunities and evidence of professional trust.

---

## 10. Privacy, security and publication rules

- Never commit credentials, API tokens, private keys, personal data or customer records.
- Never publish internal IP ranges, network diagrams or configurations that identify a third-party environment without explicit authorization.
- Sanitize screenshots, logs and command output.
- Review GitHub Pages build/deployment settings and repository security before publishing.
- Use only photos, diagrams and logos that the owner has rights to publish.
- Do not claim a project outcome without a source or owner confirmation.
- Keep drafts separate from production until reviewed.

---

## 11. Execution checklist / چک‌لیست اجرا

### Phase 1 — Foundation
- [x] Confirm goals: career credibility, client acquisition, specialist reputation.
- [x] Confirm bilingual content.
- [x] Locate the personal website repository.
- [x] Create an isolated working branch.
- [x] Complete a first-pass audit of homepage, English homepage, blog, projects, LinkedIn archive, RSS and sitemap.
- [ ] Verify LinkedIn profile identity and exact public post URLs.
- [ ] Confirm factual CV: roles, employers, dates, education, credentials and language proficiency.
- [ ] Agree on the website changes before touching production.

### Phase 2 — Website quality
- [ ] Repair or remove unverifiable LinkedIn archive entries.
- [ ] Align RSS feed with published articles.
- [ ] Validate sitemap URLs and truthful lastmod values.
- [ ] Validate all Persian/English links, canonicals and hreflang relationships.
- [ ] Remove unsupported skill percentage bars or document their measurement basis.
- [ ] Consolidate duplicated CSS/metadata only after regression testing.
- [ ] Run link, HTML, accessibility, mobile and performance checks.

### Phase 3 — LinkedIn
- [ ] Finalize headline and About section.
- [ ] Review banner and profile image.
- [ ] Rebuild Featured section with strongest verified work.
- [ ] Validate Experience, Education, Skills and Certifications against the owner's CV.
- [ ] Publish the first post only after owner review.

### Phase 4 — Content engine
- [ ] Publish one high-quality article every 1–2 weeks.
- [ ] Publish 2–3 LinkedIn posts per week.
- [ ] Publish one verified case study per month when evidence and permission exist.
- [ ] Review results monthly and adjust topics.

---

## 12. Immediate next inputs needed from the owner / اطلاعات موردنیاز

To make the next changes accurate, provide:
1. A LinkedIn profile PDF export or screenshots of the public profile sections (headline, About, Experience, Education, Skills and Certifications).
2. A current CV or a factual list of roles, employer names (only those you want public), dates, education and verified certifications.
3. Exact URLs for the LinkedIn posts that should appear in the website archive.
4. Any specific project photos, diagrams or results that are authorized for public release.

**Current status:** this document is a planning and editorial foundation only. It does not modify production website pages or LinkedIn content.


---

## 13. Owner-confirmed employment update / تأیید وضعیت شغلی

The owner confirmed that they are still employed at Mahax and that the start date stated in the CV is Dey 1404. Use **Dey 1404 – Present** in Persian. For an English-language CV, use **Dec 2025 / Jan 2026 – Present** unless the exact Gregorian day is confirmed. Do not show a calculated duration; the CV's stated 11-month duration was tied to its own update date and should not be carried forward.

### Current role — English draft

**IT Specialist | Mahax (Khadamat Bar Havaei Sari' Taraber Mahan)**  
**Dec 2025 / Jan 2026 – Present | Tehran, Iran**

- Provide Help Desk support and support IT infrastructure operations at the head office and multiple branches, including airport locations.
- Support network and passive infrastructure operations.
- Troubleshoot and support CCTV systems.
- Personally designed and developed the websites `mahexservices.ir` and `mahexcrm.ir`, as confirmed by the owner.
- Provide IT support to affiliated companies.

### نقش فعلی — پیش‌نویس فارسی

**کارشناس IT | خدمات بار هوایی سریع ترابر ماهان (ماهکس)**  
**دی ۱۴۰۴ تا کنون | تهران**

- ارائه خدمات HelpDesk و پشتیبانی عملیات زیرساخت IT در دفتر مرکزی و چند شعبه، از جمله شعب فرودگاهی.
- پشتیبانی شبکه و زیرساخت Passive.
- عیب‌یابی و پشتیبانی سامانه‌های دوربین مداربسته.
- طراحی و توسعه شخصی وب‌سایت‌های `mahexservices.ir` و `mahexcrm.ir`، طبق تأیید مالک رزومه.
- ارائه خدمات IT به شرکت‌های تابعه.

### LinkedIn About — English (recommended)

I am an IT Specialist focused on IT support, network and infrastructure operations, and practical troubleshooting.

In my current role at Mahax, I support Help Desk and IT infrastructure operations across the head office and multiple branches, including airport locations. My responsibilities include network and passive infrastructure support, CCTV troubleshooting, and IT support for affiliated companies. I personally designed and developed the `mahexservices.ir` and `mahexcrm.ir` websites.

My previous experience includes IT support, website support operations, user assistance, hardware and software troubleshooting, and maintaining office IT equipment in different organizational environments.

My technical toolkit includes Windows Server, Active Directory, DNS, DHCP, Linux, Wireshark, VoIP and VMware fundamentals. I have completed CCNA and Network+ training courses; I do not claim to hold the corresponding certifications unless separately verified.

I value structured troubleshooting: understand the scope, collect evidence, test carefully, validate the result and document the work.

Website: https://mowhmmdh.github.io/  
GitHub: https://github.com/mowhmmdh

### بخش درباره من لینکدین — فارسی (پیشنهادی)

من کارشناس فناوری اطلاعات هستم و تمرکزم بر پشتیبانی IT، عملیات شبکه و زیرساخت و عیب‌یابی عملی مسائل فنی است.

در موقعیت فعلی خود در شرکت ماهکس، خدمات HelpDesk و پشتیبانی عملیات زیرساخت IT را در دفتر مرکزی و چند شعبه، از جمله شعب فرودگاهی، ارائه می‌دهم. پشتیبانی شبکه و زیرساخت Passive، عیب‌یابی سامانه‌های دوربین مداربسته و ارائه خدمات IT به شرکت‌های تابعه از جمله مسئولیت‌های من است. همچنین طراحی و توسعه وب‌سایت‌های `mahexservices.ir` و `mahexcrm.ir` را شخصاً انجام داده‌ام.

تجربه‌های قبلی من شامل پشتیبانی IT، پشتیبانی وب‌سایت، رسیدگی به درخواست کاربران، عیب‌یابی سخت‌افزار و نرم‌افزار و نگهداری تجهیزات اداری در محیط‌های سازمانی مختلف است.

از جمله ابزارها و حوزه‌های فنی مورد استفاده یا آشنایی من می‌توان به Windows Server، Active Directory، DNS، DHCP، Linux، Wireshark، VoIP و مبانی VMware اشاره کرد. دوره‌های آموزشی CCNA و Network+ را گذرانده‌ام؛ این موارد به معنی داشتن گواهی‌نامه رسمی این دوره‌ها نیست.

در حل مسائل فنی، رویکردی ساختاریافته دارم: تعیین محدوده مشکل، جمع‌آوری شواهد، آزمایش کنترل‌شده، اعتبارسنجی نتیجه و مستندسازی.

وب‌سایت: https://mowhmmdh.github.io/  
گیت‌هاب: https://github.com/mowhmmdh

### Prior experience — wording guardrails

- **Kimiamehr Espadana Tadbir — Website Support Specialist (Aban 1401–Azar 1402):** technical website support, user issue resolution, order coordination, content updates and initial hardware/software troubleshooting.
- **Samt Newspaper Cultural and Press Institute — IT Help Desk Support (Farvardin 1401–Mehr 1401):** system, network and office equipment support; hardware/software repairs; publishing newspaper editions to the organization's named websites; office equipment maintenance.
- **Ministry of Interior — IT Support Specialist (Tir 1397–Azar 1397):** internal system/network support, OS and organizational software installation, office equipment maintenance, request documentation and reporting.

Use these organization names and role descriptions as shown in the CV. Do not imply employment type, seniority, management responsibility or exact technical scope beyond the source. Ask the owner before making these entries public.

### Date and privacy checks

- The owner confirmed current employment and the Dey 1404 start date.
- Display the role as ongoing; do not carry the CV's historical “11 months” duration into a current profile.
- Do not publish the CV's phone number, email, personal status, age, residence details or user identifier in public profile copy.
- The owner should verify the English legal/brand spelling of the employer and the two website project URLs before publication.
