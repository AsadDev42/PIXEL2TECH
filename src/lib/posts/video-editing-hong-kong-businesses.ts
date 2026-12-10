import type { PostBody } from "@/lib/blog-types";

const post: PostBody = {
  h1: "Video Editing in Hong Kong: Bilingual Subtitles and Social Formats for Businesses",
  metaTitle: "Video Editing Hong Kong: Bilingual Subtitles and Formats",
  metaDescription:
    "Video editing for Hong Kong businesses. How to choose subtitle language, lay out Chinese and English lines, and export Reels, Shorts and LinkedIn versions.",
  ogTitle: "Video Editing for Hong Kong Businesses: Bilingual Subtitles and Social Formats",
  ogDescription:
    "A practical guide for Hong Kong businesses on Traditional Chinese and English subtitles, safe zones for vertical video and the formats each platform asks for.",
  keywords: [
    "video editing hong kong",
    "video editing for Hong Kong businesses",
    "bilingual subtitles Chinese English",
    "Traditional Chinese subtitles",
    "Cantonese video subtitles",
    "social video formats Hong Kong",
  ],
  disclosure:
    "Pixel2Tech is a studio in Lahore, Pakistan that works with clients worldwide, including the US, UK, Canada and the EU, and offers the video editing services discussed here.",
  keyTakeaways: [
    "Video editing for Hong Kong businesses usually means two subtitle languages, Traditional Chinese and English, plus vertical and horizontal versions of the same video.",
    "Decide early whether Chinese subtitles follow standard written Chinese or spoken Cantonese, because it changes the wording, the length and who checks it.",
    "Chinese and English lines follow different length and reading speed rules, so a bilingual subtitle needs its own timing, not a copy of the English file.",
    "Vertical ads have busy edges, and Meta asks advertisers to keep key elements clear of 35% of the bottom of a Reel, which leaves less room for two lines of text.",
    "Have a native speaker on your side approve every Chinese line before export, whoever does the editing.",
  ],
  content: [
    {
      heading: "What video editing for Hong Kong businesses involves",
      definition:
        "Video editing for Hong Kong businesses usually means cutting one video into several platform versions, with Traditional Chinese and English subtitles laid out so both languages stay readable on a phone.",
      body: [
        "Hong Kong is a bilingual market. [Article 9 of the Basic Law](https://www.basiclaw.gov.hk/en/basiclaw/chapter1.html) says English may also be used as an official language alongside Chinese. So a business video in Hong Kong often has to work for viewers who read either language.",
        "That makes video editing in Hong Kong a little different from a single-language edit. You have more text to fit on screen, two sets of reading speeds to respect, and a choice about how the Chinese should read. You also need more versions, because the same video runs on Instagram, YouTube, LinkedIn and your website, each with its own frame and length rules.",
        "This guide covers those decisions in the order an editor needs them. If you would rather hand the work to a team, our [video editing and ads service](/services/video-editing-and-ads) page explains the formats we cut.",
      ],
    },
    {
      heading: "Which language should the subtitles use?",
      body: [
        "A Hong Kong business video might be spoken in Cantonese, English, Putonghua or a mix. The subtitle question is how the Chinese should be written. Standard written Chinese reads well for any Traditional Chinese reader. Written Cantonese keeps the voice of the speaker and can feel more natural to a local audience, but it reads differently from what is said in formal writing.",
        "Netflix's [Traditional Chinese timed text style guide](https://partnerhelp.netflixstudios.com/hc/en-us/articles/215994807) advises translators to avoid regional slang or dialect that is not widely understood across Traditional Chinese territories. That suits a video meant for Taiwan and overseas viewers as well as Hong Kong. A video made only for local customers might still choose written Cantonese. Pick one approach per video and write it in the brief.",
      ],
      table: {
        caption: "Subtitle options for a Hong Kong business video",
        headers: ["Option", "Best for", "What to watch"],
        rows: [
          [
            "Standard written Chinese only",
            "Formal videos, wider Traditional Chinese audiences",
            "Wording differs from the spoken Cantonese, so check timing against speech",
          ],
          [
            "Written Cantonese only",
            "Local social content where the speaker's voice matters",
            "Needs a reviewer who writes Cantonese comfortably",
          ],
          [
            "English only",
            "Videos for international clients or English-speaking staff",
            "Leaves out viewers who prefer to read Chinese",
          ],
          [
            "Chinese and English together",
            "Brand, recruitment and corporate videos for both audiences",
            "Two lines on screen at once, so layout and safe zones need care",
          ],
          [
            "Separate language versions",
            "Paid ads where each audience is targeted on its own",
            "More exports to name, track and approve",
          ],
        ],
      },
    },
    {
      heading: "How to lay out bilingual subtitles on screen",
      body: [
        "Chinese and English do not fit the same box. Netflix's style guides give a useful reference point. The [Traditional Chinese guide](https://partnerhelp.netflixstudios.com/hc/en-us/articles/215994807) allows up to 16 characters per line and up to 9 characters per second for adult programs. The [English (USA) guide](https://partnerhelp.netflixstudios.com/hc/en-us/articles/217350977-English-USA-Timed-Text-Style-Guide) allows 42 characters per line and up to 20 characters per second. Both allow a maximum of two lines.",
        "Those are streaming rules, not rules for ads, but they show the problem. A subtitle event that holds one comfortable English line and one Chinese line is already two lines, so each language gets one line in a bilingual layout. Long sentences have to be split into more events, and each event needs enough time on screen for both readers.",
      ],
      bullets: [
        "Put Chinese on the top line and English below, or the other way round, and keep that order for the whole video.",
        "Use a font that includes every Traditional Chinese character in your script, and test it on rare characters and brand names.",
        "Use full-width Chinese punctuation in the Chinese line, as the Netflix guide asks.",
        "Keep both lines the same size or make the second language slightly smaller, but never so small that it cannot be read on a phone.",
        "Time each event to the slower reader, then check that the English still matches the speech.",
        "Write prices, phone numbers and addresses once, in the format your customers expect.",
      ],
      callout: {
        title: "From the studio",
        body: "Ask for the subtitle text in a spreadsheet with one row per event, a Chinese column and an English column. Your reviewer can approve the words before the editor places them, and fixing a word in a spreadsheet is much quicker than fixing it inside an exported video.",
      },
    },
    {
      heading: "What social formats do Hong Kong businesses need?",
      body: [
        "Most businesses need one horizontal master and several vertical or square cutdowns. Each platform publishes its own specs, and they change, so check the official page before every big campaign. The table shows the figures we confirmed in November 2026.",
      ],
      table: {
        caption: "Platform video specs to check before export, as of November 2026",
        headers: ["Platform", "Frame", "Length", "Subtitle notes"],
        rows: [
          [
            "Instagram Reels ads",
            "9:16, 1440 x 2560 pixels",
            "Up to 15 minutes",
            "Keep text clear of 14% of the top, 35% of the bottom and 6% of each side",
          ],
          [
            "YouTube Shorts",
            "Square or vertical",
            "Up to three minutes",
            "Burned-in subtitles are the safe choice for short vertical clips",
          ],
          [
            "YouTube videos",
            "16:9",
            "Long form",
            "Upload separate subtitle tracks, such as .srt or .vtt files, for each language",
          ],
          [
            "LinkedIn video ads",
            "16:9, 1:1, 4:5 or 9:16",
            "Between 3 seconds and 30 minutes",
            "Caption files must be SRT, with plain text and no styling",
          ],
        ],
      },
      bullets: [
        "Meta's [Instagram Reels ad specs](https://www.facebook.com/business/ads-guide/update/video/instagram-reels) list the frame, length and safe zone figures above.",
        "YouTube's help page on [Shorts length](https://support.google.com/youtube/answer/15424877) confirms Shorts can run up to three minutes in a square or vertical frame.",
        "YouTube lists the [subtitle file formats](https://support.google.com/youtube/answer/2734698) it accepts, including .srt, .vtt and .ttml.",
        "LinkedIn's [video ad specs](https://www.linkedin.com/help/lms/answer/a424737) cover aspect ratios, length, file size and SRT captions.",
      ],
    },
    {
      heading: "Plan the vertical cut around the text",
      body: [
        "Two lines of subtitles take up real space in a vertical frame. On a Reel, Meta asks advertisers to keep key elements clear of 35% of the bottom of the screen, because the profile icon, captions and call to action sit there. That pushes bilingual subtitles up towards the middle of the frame, where faces and products usually sit too.",
        "The fix is to frame for the text from the start. When the editor reframes a horizontal master to 9:16, they should leave room for both subtitle lines above the bottom safe zone and keep the speaker's face clear of them. If the original was shot wide, this is easy. If it was shot tight, the editor may have to scale the picture down or move the subtitles between shots, which takes longer and should be in the quote.",
      ],
      bullets: [
        "Check each vertical export with the platform's interface on top, using a safe zone overlay or a test upload.",
        "Keep the subtitle position the same through the video, so viewers know where to look.",
        "Shorten on-screen titles in vertical cuts, because they compete with the subtitles for space.",
        "Use a short opening line in both languages, so the first second makes sense with the sound off.",
      ],
    },
    {
      heading: "Write a subtitle brief before the edit starts",
      body: [
        "Most delays in a bilingual edit come from subtitle changes after the picture is finished. Every changed word means a new export, and with two languages and several platforms that adds up quickly. A short subtitle brief settles the text before the editor starts placing it.",
      ],
      bullets: [
        "The spoken language of each speaker, and whether any lines mix Cantonese and English.",
        "The subtitle approach, such as standard written Chinese, written Cantonese, English, or both.",
        "The line order for bilingual layouts and the font you want for each language.",
        "A glossary of brand, product and place names in both languages.",
        "The name of the person who approves Chinese text and the person who approves English text.",
        "Which versions get burned-in subtitles and which get separate subtitle files.",
      ],
    },
    {
      heading: "Burned-in subtitles or separate subtitle files?",
      body: [
        "Burned-in subtitles are part of the picture. They show on every platform and every device, and you control the font and layout. The downside is that you need a new export for every language version and every text fix.",
        "Separate subtitle files sit on top of the video. Viewers can switch them on or off, and on YouTube they can choose a language. They are easy to fix after upload. They do not give you control of the look, and some placements ignore them. A common setup is burned-in bilingual subtitles for short social cuts, and separate Chinese and English tracks for long YouTube videos. Our guide to [subtitles and captions for ads](/blog/subtitles-captions-ads-watch-time) covers caption styling in more detail.",
      ],
    },
    {
      heading: "On-screen text, names and brand details",
      body: [
        "Subtitles are only part of the text in a business video. Titles, lower thirds, price cards and end cards all need a language decision too. Settle these in the brief, so the editor does not have to guess.",
      ],
      bullets: [
        "Give the official Chinese and English names of your company, products and branches, exactly as they appear on your signage.",
        "Give every speaker's name and job title in both languages, and say which goes first.",
        "Say how prices should appear, for example HK$ with or without decimals.",
        "Give the address and phone number format you use on your website.",
        "Supply your logo in both language versions if you have them.",
        "List words that must never be translated, such as product names or campaign slogans.",
      ],
    },
    {
      heading: "Working with an editor outside Hong Kong",
      body: [
        "Your editor does not have to sit in Hong Kong. The software is the same everywhere, so the result depends on the brief, the footage handoff and the review. The language check is the one part you should keep on your side. Whoever edits, the Chinese text should be written or approved by a native speaker who knows your audience.",
        "Keep footage in a folder you own, send one set of consolidated notes per round, and write deadlines in Hong Kong time. Our guide on [how to brief a video editor](/blog/how-to-brief-a-video-editor-first-cut) covers what to write, and [how to outsource video editing](/blog/how-to-outsource-video-editing) covers contracts, ownership and a paid test edit.",
      ],
      subsections: [
        {
          heading: "Where Pixel2Tech fits",
          body: [
            "We edit social video, ads and corporate films and export the versions each platform needs. We place the subtitle text your team or your translator approves. See our [outsource video editing](/outsource-video-editing) page, our [pricing](/pricing), or [contact us](/contact) to quote a first video.",
          ],
        },
      ],
    },
  ],
  faqs: [
    {
      q: "What should I look for in video editing for a Hong Kong business?",
      a: "Look for an editor who can lay out Traditional Chinese and English subtitles cleanly, export every platform version you need, and work from a subtitle sheet your team approves. Ask to see a bilingual sample on a phone screen. Agree the subtitle language approach, the deliverables and the deadline in Hong Kong time before editing starts.",
    },
    {
      q: "Should Hong Kong video subtitles use written Cantonese or standard Chinese?",
      a: "It depends on the audience. Standard written Chinese reads well for any Traditional Chinese reader and suits formal or regional videos. Written Cantonese keeps the speaker's voice and can suit local social content. Pick one approach per video, write it in the brief, and have a native speaker review the result before export.",
    },
    {
      q: "Can I show Chinese and English subtitles at the same time?",
      a: "Yes. A common layout uses one line per language, with the same order through the whole video. Because each subtitle event then holds two lines, sentences often need to be split into more events. Time each event for the slower reader, and keep both lines out of the platform's safe zone so buttons and captions do not cover them.",
    },
    {
      q: "Do I need separate videos for Instagram, YouTube and LinkedIn?",
      a: "Usually you need separate exports, not separate edits. One horizontal master can feed a YouTube video, while vertical and square cutdowns serve Reels, Shorts and LinkedIn. Each platform lists its own frame, length and caption rules, so check the official spec pages before export and name every file by platform and language.",
    },
    {
      q: "Are burned-in subtitles better than subtitle files?",
      a: "For short social clips, burned-in subtitles are often safer because they appear on every device and you control the look. For long YouTube videos, separate subtitle tracks are easier to fix and let viewers choose Chinese or English. Many businesses use both, depending on the platform and the length of the video.",
    },
  ],
  sources: [
    {
      label: "Basic Law of the Hong Kong SAR, Chapter I (Article 9)",
      href: "https://www.basiclaw.gov.hk/en/basiclaw/chapter1.html",
    },
    {
      label: "Netflix Partner Help, Chinese (Traditional) Timed Text Style Guide",
      href: "https://partnerhelp.netflixstudios.com/hc/en-us/articles/215994807",
    },
    {
      label: "Netflix Partner Help, English (USA) Timed Text Style Guide",
      href: "https://partnerhelp.netflixstudios.com/hc/en-us/articles/217350977-English-USA-Timed-Text-Style-Guide",
    },
    {
      label: "Meta Ads Guide, Instagram Reels video ad specs",
      href: "https://www.facebook.com/business/ads-guide/update/video/instagram-reels",
    },
    {
      label: "YouTube Help, Shorts length",
      href: "https://support.google.com/youtube/answer/15424877",
    },
    {
      label: "YouTube Help, Supported subtitle and closed caption files",
      href: "https://support.google.com/youtube/answer/2734698",
    },
    {
      label: "LinkedIn Help, Video ads advertising specifications",
      href: "https://www.linkedin.com/help/lms/answer/a424737",
    },
  ],
  internalLinks: [
    { label: "Video editing and ads service", to: "/services/video-editing-and-ads" },
    { label: "Outsource video editing services", to: "/outsource-video-editing" },
    {
      label: "Subtitles and captions for ads",
      to: "/blog/subtitles-captions-ads-watch-time",
    },
    {
      label: "How to brief a video editor",
      to: "/blog/how-to-brief-a-video-editor-first-cut",
    },
    { label: "How to outsource video editing", to: "/blog/how-to-outsource-video-editing" },
    { label: "Pricing", to: "/pricing" },
    {
      label: "Watch: YouTube strategy with illustrated presenter",
      to: "/watch/cash-cow-youtube-videos/v-rm35ct",
    },
    {
      label: "Watch: New-channel launch motion graphics",
      to: "/watch/cash-cow-youtube-videos/v-1dyb03s",
    },
    {
      label: "Watch: Strategy-led kinetic typography explainer",
      to: "/watch/cash-cow-youtube-videos/v-19gkqs7",
    },
    {
      label: "Watch: Narrated book and research montage",
      to: "/watch/cash-cow-youtube-videos/v-138y3p6",
    },
    {
      label: "Watch: Finance narration with supporting B-roll",
      to: "/watch/cash-cow-youtube-videos/v-yvgjzd",
    },
  ],
  cta: {
    title: "Get one video ready for every platform",
    body: "Send us the footage and your approved Chinese and English subtitle sheet. We will quote the edit, agree the platform versions and deadlines in Hong Kong time, and deliver every export named by platform and language.",
  },
};

export default post;
