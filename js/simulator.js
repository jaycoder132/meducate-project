// ======================================
// MEDUCATE 2.0 - BRANCHING SCENARIO DATA
// All patients and cases are fictional.
// ======================================

const simText = bilingual;

// Creates one possible decision.

function simChoice(en, fil, safe, next, feedbackEn, feedbackFil) {
  return {
    text: simText(en, fil),
    safe,
    next,
    feedback: simText(feedbackEn, feedbackFil)
  };
}

// Creates one situation in a scenario.

function simNode(
  title,
  situation,
  choices,
  lesson,
  source
) {
  return {
    title,
    situation,
    choices,
    lesson,
    source
  };
}

const simulatorSources = {
  hypertension: {
    name: "WHO - Hypertension",
    url: "https://www.who.int/news-room/fact-sheets/detail/hypertension"
  },

  monitoring: {
    name: "American Heart Association - Home Blood Pressure Monitoring",
    url: "https://www.heart.org/en/health-topics/high-blood-pressure/understanding-blood-pressure-readings/monitoring-your-blood-pressure-at-home"
  },

  diet: {
    name: "WHO - Healthy Diet",
    url: "https://www.who.int/news-room/fact-sheets/detail/healthy-diet"
  },

  medication: {
    name: "MedlinePlus - Drug Safety",
    url: "https://medlineplus.gov/drugsafety.html"
  },

  literacy: {
    name: "MedlinePlus - Evaluating Health Information",
    url: "https://medlineplus.gov/evaluatinghealthinformation.html"
  },

  fda: {
    name: "FDA Philippines",
    url: "https://www.fda.gov.ph/"
  }
};


const simulatorCases = {

  // ====================================
  // SCENARIO 01 - HYPERTENSION
  // ====================================

  hypertension: {

    title: simText(
      "Understanding Hypertension",
      "Pag unawa sa Hypertension"
    ),

    name: "Maria",
    age: 56,
    image: "images/hypertension.jpg",

    description: simText(
      "An unexpected blood pressure reading.",
      "Hindi inaasahang mataas na blood pressure."
    ),

    nodes: {

      start: simNode(

        simText(
          "An Unexpected Reading",
          "Hindi Inaasahang Resulta"
        ),

        simText(
          "Maria checks her blood pressure at home. Her reading is 150/95 mmHg. She feels well and has no concerning symptoms.",
          "Nagpasukat si Maria ng blood pressure sa bahay. Ang resulta ay 150/95 mmHg. Maayos ang kanyang pakiramdam at wala siyang nakababahalang sintomas."
        ),

        [
          simChoice(
            "Ignore the reading because she feels well.",
            "Balewalain ang resulta dahil maayos ang pakiramdam.",
            false,
            "reviewPath",
            "High blood pressure may occur without symptoms.",
            "Maaaring mataas ang blood pressure kahit walang sintomas."
          ),

          simChoice(
            "Rest for five minutes and repeat the measurement correctly.",
            "Magpahinga nang limang minuto at sukatin muli nang tama.",
            true,
            "safePath",
            "Proper measurement helps obtain a more reliable reading.",
            "Makatutulong ang tamang pagsukat upang makakuha ng mas maaasahang resulta."
          ),

          simChoice(
            "Take an extra maintenance tablet without advice.",
            "Uminom ng dagdag na maintenance nang walang payo ng doktor.",
            false,
            "reviewPath",
            "Changing medication doses without professional advice may cause harm.",
            "Maaaring makasama ang pagbabago ng dosis nang walang payo ng doktor."
          )
        ],

        simText(
          "Blood pressure should be measured properly. Symptoms alone are not reliable.",
          "Mahalaga ang tamang pagsukat ng blood pressure. Hindi sapat na basehan ang sintomas lamang."
        ),

        "monitoring"

      ),

      safePath: simNode(

        simText(
          "Repeated Elevated Readings",
          "Paulit-ulit na Mataas na Presyon"
        ),

        simText(
          "Maria repeats her measurement correctly. Her readings remain elevated. She wants to know what to do next.",
          "Inulit ni Maria ang pagsukat nang tama. Mataas pa rin ang resulta. Nais niyang malaman ang susunod na dapat gawin."
        ),

        [
          simChoice(
            "Record the readings and arrange a healthcare consultation.",
            "Itala ang resulta at magpakonsulta sa doktor.",
            true,
            "final",
            "Repeated elevated readings warrant professional assessment.",
            "Ang paulit-ulit na mataas na presyon ay dapat masuri ng doktor."
          ),

          simChoice(
            "Borrow a neighbor's blood pressure medicine.",
            "Humiram ng gamot sa hypertension ng kapitbahay.",
            false,
            "final",
            "Prescription medicines should not be shared.",
            "Hindi dapat gumamit ng gamot na inireseta para sa ibang tao."
          ),

          simChoice(
            "Stop monitoring her blood pressure.",
            "Itigil ang pagsukat ng blood pressure.",
            false,
            "final",
            "Monitoring helps identify persistent blood pressure problems.",
            "Makatutulong ang pagsukat upang malaman kung patuloy na mataas ang presyon."
          )
        ],

        simText(
          "Bring recorded readings to your healthcare consultation.",
          "Dalhin ang mga naitalang resulta kapag magpapakonsulta."
        ),

        "hypertension"

      ),

      reviewPath: simNode(

        simText(
          "Reconsidering the Decision",
          "Pag-isipan Muli ang Desisyon"
        ),

        simText(
          "Maria receives educational guidance explaining that hypertension can occur without symptoms and that medication should not be changed without advice.",
          "Nalaman ni Maria na maaaring walang sintomas ang hypertension at hindi dapat baguhin ang gamot nang walang payo ng doktor."
        ),

        [
          simChoice(
            "Continue relying on symptoms alone.",
            "Patuloy na umasa lamang sa nararamdamang sintomas.",
            false,
            "final",
            "Symptoms alone cannot establish normal blood pressure.",
            "Hindi matitiyak sa sintomas lamang kung normal ang blood pressure."
          ),

          simChoice(
            "Repeat the measurement properly and seek professional advice.",
            "Sukatin muli nang tama at humingi ng payo sa doktor.",
            true,
            "final",
            "Proper monitoring and professional guidance support safer decisions.",
            "Ang tamang pagsukat at payo ng doktor ay nakatutulong sa ligtas na desisyon."
          ),

          simChoice(
            "Search for a miracle cure instead.",
            "Maghanap na lamang ng agarang lunas sa internet.",
            false,
            "final",
            "Unverified remedies should not replace medical assessment.",
            "Hindi dapat ipalit ang hindi napatunayang remedyo sa pagpapakonsulta."
          )
        ],

        simText(
          "Feeling healthy does not guarantee normal blood pressure.",
          "Hindi garantiya ng normal na presyon ang magandang pakiramdam."
        ),

        "hypertension"

      ),

      final: simNode(

        simText(
          "Long-Term Blood Pressure Management",
          "Pangmatagalang Pangangalaga sa Hypertension"
        ),

        simText(
          "In the next learning situation, Maria has consulted a healthcare professional and received an individualized care plan.",
          "Sa susunod na sitwasyon, nakapagpakonsulta na si Maria at nakatanggap ng planong pangangalaga para sa kanyang kondisyon."
        ),

        [
          simChoice(
            "Stop treatment whenever she feels better.",
            "Itigil ang gamot kapag maganda na ang pakiramdam.",
            false,
            "end",
            "Treatment should not be stopped without professional advice.",
            "Hindi dapat itigil ang gamot nang walang payo ng doktor."
          ),

          simChoice(
            "Replace treatment with an advertised supplement.",
            "Palitan ang gamot ng supplement na nakita sa advertisement.",
            false,
            "end",
            "Unverified supplements are not substitutes for prescribed treatment.",
            "Hindi kapalit ng iniresetang gamot ang hindi napatunayang supplement."
          ),

          simChoice(
            "Follow the care plan and maintain healthy habits.",
            "Sundin ang planong paggamot at malusog na pamumuhay.",
            true,
            "end",
            "Consistent care supports blood pressure management.",
            "Ang tuloy-tuloy na pangangalaga ay nakatutulong sa pagkontrol ng presyon."
          )
        ],

        simText(
          "Hypertension generally requires ongoing management.",
          "Karaniwang nangangailangan ng tuloy-tuloy na pangangalaga ang hypertension."
        ),

        "hypertension"

      )

    }

  },


  // ====================================
  // SCENARIO 02 - HEALTHY FILIPINO LIFESTYLE
  // ====================================

  diabetes: {

    title: simText(
      "Healthy Filipino Lifestyle",
      "Malusog na Pamumuhay ng Pilipino"
    ),

    name: "Roberto",
    age: 60,
    image: "images/lifestyle.jpg",

    description: simText(
      "Making healthier everyday food choices.",
      "Pagpili ng masustansiyang pagkain araw-araw."
    ),

    nodes: {

      start: simNode(

        simText(
          "Preparing a Family Meal",
          "Paghahanda ng Pagkain para sa Pamilya"
        ),

        simText(
          "Roberto has hypertension. He is preparing lunch and usually adds plenty of patis, toyo, and bagoong to his meals.",
          "May hypertension si Roberto. Naghahanda siya ng tanghalian at karaniwang naglalagay ng maraming patis, toyo, at bagoong sa pagkain."
        ),

        [
          simChoice(
            "Use less salty seasoning and add herbs for flavor.",
            "Bawasan ang maalat na pampalasa at gumamit ng bawang at luya.",
            true,
            "safePath",
            "Reducing salty condiments can help lower sodium intake.",
            "Makatutulong ang pagbabawas ng maalat na pampalasa upang mabawasan ang sodium."
          ),

          simChoice(
            "Use unlimited rock salt because it is natural.",
            "Gumamit ng maraming rock salt dahil natural ito.",
            false,
            "reviewPath",
            "Rock salt still contains sodium.",
            "May sodium pa rin ang rock salt."
          ),

          simChoice(
            "Add extra patis because it is not table salt.",
            "Dagdagan ang patis dahil hindi naman ito ordinaryong asin.",
            false,
            "reviewPath",
            "Patis can contain substantial amounts of sodium.",
            "Maaaring mataas ang sodium sa patis."
          )
        ],

        simText(
          "Sodium comes from salt, condiments, and processed foods.",
          "Ang sodium ay matatagpuan sa asin, pampalasa, at naprosesong pagkain."
        ),

        "diet"

      ),

      safePath: simNode(

        simText(
          "Choosing Food at the Store",
          "Pagpili ng Pagkain sa Tindahan"
        ),

        simText(
          "Roberto now wants to compare two packaged foods at a nearby store.",
          "Nais ngayon ni Roberto na paghambingin ang dalawang nakapaketeng pagkain sa tindahan."
        ),

        [
          simChoice(
            "Choose the product with the most attractive packaging.",
            "Piliin ang may pinakamagandang pakete.",
            false,
            "final",
            "Packaging design does not establish nutritional quality.",
            "Hindi basehan ng sustansiya ang magandang pakete."
          ),

          simChoice(
            "Compare sodium content using equivalent serving sizes.",
            "Ihambing ang sodium gamit ang magkaparehong dami ng serving.",
            true,
            "final",
            "Nutrition labels can help guide lower-sodium choices.",
            "Makatutulong ang nutrition label sa pagpili ng pagkaing mas mababa sa sodium."
          ),

          simChoice(
            "Ignore the nutrition information.",
            "Huwag basahin ang impormasyon sa pakete.",
            false,
            "final",
            "Nutrition information helps identify sodium content.",
            "Mahalaga ang impormasyon sa pakete upang malaman ang dami ng sodium."
          )
        ],

        simText(
          "Check serving sizes when comparing nutrition labels.",
          "Tingnan ang serving size kapag naghahambing ng nutrition labels."
        ),

        "diet"

      ),

      reviewPath: simNode(

        simText(
          "Understanding Hidden Sodium",
          "Pagkilala sa Sodium sa Pagkain"
        ),

        simText(
          "Roberto learns that rock salt, patis, toyo, and bagoong can all contribute to sodium intake.",
          "Nalaman ni Roberto na ang rock salt, patis, toyo, at bagoong ay maaaring makadagdag sa sodium na kanyang nakakain."
        ),

        [
          simChoice(
            "Continue using unlimited amounts of salty condiments.",
            "Patuloy na gumamit ng maraming maalat na pampalasa.",
            false,
            "final",
            "Excess sodium can contribute to elevated blood pressure.",
            "Maaaring magpataas ng presyon ang sobrang sodium."
          ),

          simChoice(
            "Use calamansi as a replacement for maintenance medicine.",
            "Gamitin ang calamansi bilang kapalit ng maintenance.",
            false,
            "final",
            "Calamansi is not a proven replacement for hypertension medicine.",
            "Hindi napatunayang kapalit ng gamot sa hypertension ang calamansi."
          ),

          simChoice(
            "Reduce salty condiments and use herbs for flavor.",
            "Bawasan ang maalat na pampalasa at gumamit ng bawang, luya, at iba pa.",
            true,
            "final",
            "Flavor can be maintained while reducing added sodium.",
            "Maaaring mapanatili ang lasa ng pagkain habang binabawasan ang asin."
          )
        ],

        simText(
          "Natural salt is not automatically safe in unlimited amounts.",
          "Hindi ibig sabihin na ligtas ang sobrang paggamit ng natural na asin."
        ),

        "diet"

      ),

      final: simNode(

        simText(
          "Building a Sustainable Routine",
          "Pagbuo ng Malusog na Routine"
        ),

        simText(
          "Roberto wants to improve his lifestyle beyond food choices.",
          "Nais ni Roberto na mapabuti ang kanyang pamumuhay bukod sa pagpili ng pagkain."
        ),

        [
          simChoice(
            "Follow a suitable walking routine and continue prescribed care.",
            "Regular na maglakad ayon sa kakayahan at sundin ang iniresetang pangangalaga.",
            true,
            "end",
            "Appropriate physical activity and prescribed care support health.",
            "Makatutulong ang angkop na ehersisyo at wastong paggamot."
          ),

          simChoice(
            "Stop all medicine because he is eating healthier.",
            "Itigil ang lahat ng gamot dahil masustansiya na ang pagkain.",
            false,
            "end",
            "Healthy eating does not automatically remove the need for medicine.",
            "Hindi awtomatikong nawawala ang pangangailangan sa gamot dahil sa masustansiyang pagkain."
          ),

          simChoice(
            "Follow an extreme exercise routine without considering his condition.",
            "Gumawa ng matinding ehersisyo nang hindi isinasaalang-alang ang kondisyon.",
            false,
            "end",
            "Physical activity should be appropriate to individual health needs.",
            "Dapat angkop sa kondisyon ng katawan ang ehersisyo."
          )
        ],

        simText(
          "Healthy habits complement appropriate medical treatment.",
          "Ang malusog na pamumuhay ay katuwang ng wastong paggamot."
        ),

        "hypertension"

      )

    }

  },


  // ====================================
  // SCENARIO 03 - MEDICATION SAFETY
  // ====================================

  medication: {

    title: simText(
      "Medication Safety",
      "Ligtas na Paggamit ng Gamot"
    ),

    name: "Lorna",
    age: 58,
    image: "images/medication.jpg",

    description: simText(
      "Evaluating advice about maintenance medicine.",
      "Pagsusuri ng payo tungkol sa maintenance."
    ),

    nodes: {

      start: simNode(

        simText(
          "Advice from a Neighbor",
          "Payo ng Kapitbahay"
        ),

        simText(
          "A neighbor tells Lorna that a herbal drink can replace her prescribed blood pressure medicine.",
          "Sinabihan si Lorna ng kapitbahay na maaaring ipalit ang herbal drink sa kanyang maintenance para sa hypertension."
        ),

        [
          simChoice(
            "Stop her maintenance medicine immediately.",
            "Itigil agad ang maintenance.",
            false,
            "reviewPath",
            "Stopping prescribed medicine without advice may be harmful.",
            "Maaaring makasama ang pagtigil ng gamot nang walang payo ng doktor."
          ),

          simChoice(
            "Consult her doctor or pharmacist before making changes.",
            "Kumonsulta muna sa doktor o parmasyutiko.",
            true,
            "safePath",
            "Professional guidance helps prevent unsafe treatment changes.",
            "Makatutulong ang propesyonal na payo upang maiwasan ang mapanganib na pagbabago sa gamot."
          ),

          simChoice(
            "Assume the herbal drink is safe because it is natural.",
            "Ipagpalagay na ligtas ang herbal drink dahil natural ito.",
            false,
            "reviewPath",
            "Natural products may still cause adverse effects or interactions.",
            "Maaari pa ring magkaroon ng masamang epekto ang natural na produkto."
          )
        ],

        simText(
          "Never replace prescribed medicine based only on personal testimonials.",
          "Huwag palitan ang iniresetang gamot dahil lamang sa personal na karanasan ng ibang tao."
        ),

        "medication"

      ),

      safePath: simNode(

        simText(
          "Checking the Product",
          "Pagsusuri sa Produkto"
        ),

        simText(
          "Lorna finds an advertisement claiming that the herbal product is FDA registered.",
          "Nakakita si Lorna ng advertisement na nagsasabing FDA registered ang herbal product."
        ),

        [
          simChoice(
            "Assume registration proves it cures hypertension.",
            "Ipagpalagay na patunay ng paggaling sa hypertension ang registration.",
            false,
            "final",
            "Registration alone does not prove a product treats hypertension.",
            "Hindi sapat ang registration upang patunayang gamot ito sa hypertension."
          ),

          simChoice(
            "Verify the registration and ask about its approved use.",
            "Kumpirmahin ang registration at alamin ang pinahihintulutang gamit nito.",
            true,
            "final",
            "Official verification helps establish what is actually authorized.",
            "Makatutulong ang opisyal na pagsusuri upang malaman ang tunay na pinahihintulutang gamit."
          ),

          simChoice(
            "Trust the seller without checking.",
            "Maniwala agad sa nagbebenta.",
            false,
            "final",
            "A seller's claim should be independently verified.",
            "Dapat suriin ang pahayag ng nagbebenta gamit ang opisyal na sanggunian."
          )
        ],

        simText(
          "Check official FDA information and consult a healthcare professional.",
          "Suriin ang opisyal na impormasyon ng FDA at kumonsulta sa doktor o parmasyutiko."
        ),

        "fda"

      ),

      reviewPath: simNode(

        simText(
          "Understanding Medicine Interactions",
          "Pag unawa sa Pagsasabay ng Gamot"
        ),

        simText(
          "Lorna learns that herbal products may interact with prescribed medicines. She has not yet made any treatment changes.",
          "Nalaman ni Lorna na maaaring magkaroon ng masamang epekto ang pagsasabay ng herbal product at maintenance. Hindi pa niya binabago ang kanyang gamot."
        ),

        [
          simChoice(
            "Discuss all medicines and supplements with a pharmacist.",
            "Ipaalam sa parmasyutiko ang lahat ng gamot at supplement.",
            true,
            "final",
            "Reviewing medicines and supplements helps identify possible interactions.",
            "Makatutulong ang pagsusuri ng mga gamot at supplement upang malaman ang posibleng masamang epekto."
          ),

          simChoice(
            "Hide her supplement use from her doctor.",
            "Huwag ipaalam sa doktor ang paggamit ng supplement.",
            false,
            "final",
            "Healthcare professionals need accurate medication information.",
            "Mahalagang malaman ng doktor ang lahat ng gamot at supplement na ginagamit."
          ),

          simChoice(
            "Take extra maintenance medicine to compensate.",
            "Uminom ng dagdag na maintenance bilang pambawi.",
            false,
            "final",
            "Unsupervised dose changes may be dangerous.",
            "Maaaring mapanganib ang pagbabago ng dosis nang walang payo."
          )
        ],

        simText(
          "Natural does not always mean safe.",
          "Hindi lahat ng natural na produkto ay ligtas."
        ),

        "medication"

      ),

      final: simNode(

        simText(
          "A Missed Medication Dose",
          "Nakalimutang Uminom ng Gamot"
        ),

        simText(
          "In another situation, Lorna forgets one scheduled dose of her maintenance medicine.",
          "Sa isa pang sitwasyon, nakalimutan ni Lorna ang isang nakatakdang dosis ng maintenance."
        ),

        [
          simChoice(
            "Automatically double the next dose.",
            "Doblehin agad ang susunod na dosis.",
            false,
            "end",
            "Missed-dose instructions depend on the specific medicine.",
            "Depende sa uri ng gamot ang dapat gawin kapag may nakaligtaang dosis."
          ),

          simChoice(
            "Follow medicine-specific instructions or ask her pharmacist.",
            "Sundin ang tagubilin para sa gamot o magtanong sa parmasyutiko.",
            true,
            "end",
            "Medicine-specific guidance helps prevent dosing errors.",
            "Makatutulong ang wastong tagubilin upang maiwasan ang maling dosis."
          ),

          simChoice(
            "Permanently discontinue her treatment.",
            "Tuluyang itigil ang paggamot.",
            false,
            "end",
            "Treatment changes require professional guidance.",
            "Kailangan ng payo ng doktor bago baguhin ang paggamot."
          )
        ],

        simText(
          "Do not automatically double a missed dose.",
          "Huwag basta doblehin ang dosis kapag nakalimutang uminom."
        ),

        "medication"

      )

    }

  },


  // ====================================
  // SCENARIO 04 - DIGITAL HEALTH LITERACY
  // ====================================

  literacy: {

    title: simText(
      "Digital Health Literacy",
      "Impormasyong Pangkalusugan Online"
    ),

    name: "Ernesto",
    age: 52,
    image: "images/literacy.jpg",

    description: simText(
      "Investigating a suspicious online health claim.",
      "Pagsusuri ng kahina-hinalang pahayag sa internet."
    ),

    nodes: {

      start: simNode(

        simText(
          "A Viral Health Advertisement",
          "Isang Sikat na Health Advertisement"
        ),

        simText(
          "Ernesto receives a forwarded message claiming that a supplement can cure hypertension in three days.",
          "Nakatanggap si Ernesto ng forwarded message na nagsasabing kayang pagalingin ng supplement ang hypertension sa loob ng tatlong araw."
        ),

        [
          simChoice(
            "Buy the supplement immediately.",
            "Bilhin agad ang supplement.",
            false,
            "reviewPath",
            "Guaranteed quick cures require careful verification.",
            "Kailangang suriin ang mga pangako ng agarang paggaling."
          ),

          simChoice(
            "Forward the message to his family without checking.",
            "I-forward agad sa pamilya nang hindi sinusuri.",
            false,
            "reviewPath",
            "Sharing unverified claims can spread misinformation.",
            "Maaaring kumalat ang maling impormasyon kapag ipinasa ito nang hindi sinusuri."
          ),

          simChoice(
            "Check the source and supporting evidence.",
            "Suriin ang pinagmulan at ebidensiya ng pahayag.",
            true,
            "safePath",
            "Source verification supports informed health decisions.",
            "Makatutulong ang pagsusuri ng sanggunian sa wastong desisyon."
          )
        ],

        simText(
          "Pause and verify before buying, sharing, or acting.",
          "Huminto muna at magsuri bago bumili, mag-share, o sumunod."
        ),

        "literacy"

      ),

      safePath: simNode(

        simText(
          "Investigating the Source",
          "Pagsusuri sa Pinagmulan"
        ),

        simText(
          "Ernesto opens the website. It contains testimonials but no clear author or scientific references.",
          "Binuksan ni Ernesto ang website. May mga personal na kuwento ngunit walang malinaw na may-akda o siyentipikong sanggunian."
        ),

        [
          simChoice(
            "Trust the website because it looks professional.",
            "Maniwala dahil maganda ang disenyo ng website.",
            false,
            "final",
            "Professional design does not guarantee accuracy.",
            "Hindi garantiya ng katotohanan ang magandang disenyo."
          ),

          simChoice(
            "Compare the claim with credible medical resources.",
            "Ihambing ang pahayag sa mapagkakatiwalaang sangguniang medikal.",
            true,
            "final",
            "Independent verification helps identify unsupported claims.",
            "Makatutulong ang paghahambing upang makilala ang pahayag na walang sapat na patunay."
          ),

          simChoice(
            "Accept the testimonials as scientific proof.",
            "Ituring na siyentipikong patunay ang mga personal na kuwento.",
            false,
            "final",
            "Testimonials alone cannot establish medical effectiveness.",
            "Hindi sapat na patunay ng bisa ang personal na karanasan lamang."
          )
        ],

        simText(
          "Check authorship, dates, evidence, and independent sources.",
          "Suriin ang may-akda, petsa, ebidensiya, at iba pang sanggunian."
        ),

        "literacy"

      ),

      reviewPath: simNode(

        simText(
          "Recognizing Manipulation",
          "Pagkilala sa Mapanlinlang na Paraan"
        ),

        simText(
          "Before taking further action, Ernesto notices that the advertisement pressures readers to buy immediately and provides no reliable evidence.",
          "Bago gumawa ng susunod na hakbang, napansin ni Ernesto na pinipilit ng advertisement ang mga tao na bumili agad kahit walang sapat na ebidensiya."
        ),

        [
          simChoice(
            "Believe the claim because it has many likes.",
            "Maniwala dahil maraming likes.",
            false,
            "final",
            "Popularity does not establish medical accuracy.",
            "Hindi patunay ng katotohanan ang kasikatan."
          ),

          simChoice(
            "Purchase before the advertised offer expires.",
            "Bumili bago matapos ang promo.",
            false,
            "final",
            "Sales pressure should not replace careful verification.",
            "Hindi dapat ipalit ang pagmamadali sa maingat na pagsusuri."
          ),

          simChoice(
            "Pause and investigate the claim using official sources.",
            "Huminto muna at suriin ang pahayag gamit ang opisyal na sanggunian.",
            true,
            "final",
            "Verification helps prevent unsafe decisions.",
            "Makatutulong ang pagsusuri upang maiwasan ang mapanganib na desisyon."
          )
        ],

        simText(
          "Urgency, miracle cures, and missing evidence are warning signs.",
          "Ang pagmamadali, pangakong agarang paggaling, at kakulangan ng ebidensiya ay mga babala."
        ),

        "literacy"

      ),

      final: simNode(

        simText(
          "Making an Informed Decision",
          "Paggawa ng Wastong Desisyon"
        ),

        simText(
          "Ernesto finds no reliable evidence supporting the advertised cure. A family member asks whether they should use the product.",
          "Walang nakitang sapat na ebidensiya si Ernesto tungkol sa sinasabing lunas. Nagtatanong ang isang kapamilya kung dapat ba nilang gamitin ang produkto."
        ),

        [
          simChoice(
            "Explain the warning signs and recommend professional advice.",
            "Ipaliwanag ang mga babala at hikayatin silang kumonsulta sa doktor.",
            true,
            "end",
            "Sharing verified guidance supports safer community health decisions.",
            "Ang pagbabahagi ng nasuring impormasyon ay nakatutulong sa ligtas na desisyon."
          ),

          simChoice(
            "Recommend the product despite the missing evidence.",
            "Irekomenda ang produkto kahit walang sapat na patunay.",
            false,
            "end",
            "Unsupported recommendations can expose others to harm.",
            "Maaaring makasama sa ibang tao ang rekomendasyong walang sapat na patunay."
          ),

          simChoice(
            "Encourage the family member to stop prescribed treatment.",
            "Hikayatin ang kapamilya na itigil ang iniresetang gamot.",
            false,
            "end",
            "Online claims should not replace professional treatment guidance.",
            "Hindi dapat ipalit ang online na pahayag sa wastong payong medikal."
          )
        ],

        simText(
          "Verify health information before sharing it with others.",
          "Suriin muna ang impormasyong pangkalusugan bago ito ibahagi."
        ),

        "literacy"

      )

    }

  }

};
