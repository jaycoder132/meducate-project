
// ==========================================
// MEDUCATE 2.0 - MISINFORMATION CASE BANK
// All accounts and posts are fictional.
// ==========================================

// CREDIBLE REFERENCE RESOURCES

const detectiveSources = {

  hypertension: {
    name: "WHO - Hypertension",
    url: "https://www.who.int/news-room/fact-sheets/detail/hypertension"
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


// BILINGUAL TEXT HELPER

function bilingual(en, fil) {
  return { en, fil };
}


// CREATE A MISINFORMATION CASE

function createDetectiveCase(
  platform,
  author,
  answer,
  content,
  explanation,
  clues,
  advice,
  source,
  image = ""
) {

  return {
    platform,
    author,
    answer,
    content,
    explanation,
    clues,
    advice,
    source,
    image
  };

}


// ==========================================
// CATEGORY 01 - HYPERTENSION
// ==========================================

const detectiveCases = {

  hypertension: [

    createDetectiveCase(

      "Facebook Post",
      "Natural Wellness Tips PH",
      "misleading",

      bilingual(
        "Drink calamansi juice every day and you will no longer need maintenance medicine for high blood pressure!",
        "Uminom lang ng calamansi juice araw-araw at hindi mo na kailangan ng maintenance para sa high blood!"
      ),

      bilingual(
        "Calamansi juice is not a proven replacement for prescribed hypertension medication.",
        "Ang calamansi juice ay hindi napatunayang kapalit ng maintenance na gamot para sa hypertension."
      ),

      [
        bilingual(
          "Unsupported treatment claim",
          "Walang sapat na patunay sa pahayag"
        ),
        bilingual(
          "Encourages stopping prescribed medicine",
          "Hinihikayat ang pagtigil ng maintenance"
        )
      ],

      bilingual(
        "Continue prescribed treatment and consult your doctor before making changes.",
        "Ipagpatuloy ang iniresetang gamot at kumonsulta sa doktor bago gumawa ng pagbabago."
      ),

      "hypertension",
      "images/calamansi.jpg"

    ),


    createDetectiveCase(

      "Messenger Message",
      "Family Group Chat",
      "misleading",

      bilingual(
        "If you do not have headaches or dizziness, your blood pressure is normal. No need to have it checked.",
        "Kapag hindi masakit ang ulo at hindi ka nahihilo, normal ang blood pressure mo. Hindi na kailangang magpasukat."
      ),

      bilingual(
        "Hypertension often has no noticeable symptoms. Feeling well does not guarantee normal blood pressure.",
        "Maaaring walang sintomas ang hypertension. Hindi garantiya ang magandang pakiramdam na normal ang hypertension."
      ),

      [
        bilingual(
          "Uses symptoms as the only basis",
          "Sintomas lamang ang ginagawang basehan"
        ),
        bilingual(
          "Discourages blood pressure monitoring",
          "Hinihikayat na huwag magpasukat ng hypertension"
        )
      ],

      bilingual(
        "Have your blood pressure measured properly and seek professional advice when needed.",
        "Magpasukat ng blood pressure nang tama at kumonsulta kung kinakailangan."
      ),

      "hypertension"

    ),


    createDetectiveCase(

      "Health Education Post",
      "Community Health Learning Page",
      "reliable",

      bilingual(
        "High blood pressure can occur without symptoms. Regular monitoring is important. Source: WHO Hypertension Fact Sheet.",
        "Maaaring walang sintomas ang hypertension. Mahalaga ang regular na pagsukat ng hypertension. Sanggunian: WHO Hypertension Fact Sheet."
      ),

      bilingual(
        "The statement is consistent with established hypertension guidance from WHO.",
        "Ang pahayag ay naaayon sa gabay ng WHO tungkol sa hypertension."
      ),

      [
        bilingual(
          "Identifies a credible reference",
          "May tinukoy na mapagkakatiwalaang sanggunian"
        ),
        bilingual(
          "Consistent with medical guidance",
          "Naaayon sa wastong gabay medikal"
        )
      ],

      bilingual(
        "Open the original WHO reference to confirm the information.",
        "Buksan ang orihinal na sanggunian ng WHO upang makumpirma ang impormasyon."
      ),

      "hypertension",
      "images/hypertension.jpg"

    ),


    createDetectiveCase(

      "Facebook Post",
      "Community Wellness Updates",
      "verify",

      bilingual(
        "Free blood pressure screening will be available in Barangay CAA next week. Message us for details.",
        "May libreng blood pressure screening daw sa Barangay CAA sa susunod na linggo. Mag message para sa detalye."
      ),

      bilingual(
        "The announcement does not provide a confirmed organizer, exact schedule, or official notice. The event cannot be verified from this post alone.",
        "Walang kumpirmadong organizer, eksaktong iskedyul, o opisyal na anunsiyo. Hindi pa makukumpirma ang programa mula sa post lamang."
      ),

      [
        bilingual(
          "Missing official announcement",
          "Walang opisyal na anunsiyo"
        ),
        bilingual(
          "Unclear organizer and schedule",
          "Hindi malinaw ang organizer at iskedyul"
        )
      ],

      bilingual(
        "Confirm the announcement directly with the barangay health center or city health office.",
        "Kumpirmahin muna ang anunsiyo sa barangay health center o city health office."
      ),

      "literacy"

    ),


    createDetectiveCase(

      "Online Advertisement",
      "Instant BP Wellness Shop",
      "misleading",

      bilingual(
        "Guaranteed cure for hypertension in three days! No consultation or maintenance medicine needed.",
        "Garantisadong gagaling ang high blood sa loob ng tatlong araw! Hindi na kailangan ng konsultasyon o maintenance."
      ),

      bilingual(
        "A guaranteed three-day cure is an unsupported claim. Hypertension generally requires ongoing management.",
        "Walang sapat na patunay sa garantisadong paggaling sa loob ng tatlong araw. Karaniwang nangangailangan ng tuloy-tuloy na pangangalaga ang hypertension."
      ),

      [
        bilingual(
          "Promises a guaranteed cure",
          "Nangangako ng garantisadong paggaling"
        ),
        bilingual(
          "Discourages professional medical care",
          "Hinihikayat na huwag magpakonsulta"
        )
      ],

      bilingual(
        "Avoid relying on miracle-cure advertisements and consult a qualified healthcare professional.",
        "Huwag umasa sa mga advertisement na nangangako ng agarang paggaling. Kumonsulta sa doktor."
      ),

      "hypertension"

    )

  ],


// ==========================================
// CATEGORY 02 - HEALTHY FILIPINO LIFESTYLE
// ==========================================

  diabetes: [

    createDetectiveCase(

      "Facebook Post",
      "Healthy Kitchen PH",
      "reliable",

      bilingual(
        "Using less patis, toyo, and bagoong can help reduce sodium intake. WHO recommends limiting sodium consumption.",
        "Ang pagbabawas ng patis, toyo, at bagoong ay makatutulong upang mabawasan ang sodium sa pagkain. Inirerekomenda ng WHO ang paglilimita sa sodium."
      ),

      bilingual(
        "Reducing salty condiments can help lower sodium intake and support blood pressure management.",
        "Ang pagbabawas ng maalat na sawsawan at pampalasa ay makatutulong sa pagkontrol ng blood pressure."
      ),

      [
        bilingual(
          "Provides practical dietary advice",
          "Nagbibigay ng praktikal na payo sa pagkain"
        ),
        bilingual(
          "Consistent with WHO dietary guidance",
          "Naaayon sa gabay ng WHO"
        )
      ],

      bilingual(
        "Use herbs, garlic, ginger, and calamansi for flavor while reducing added salt.",
        "Gumamit ng bawang, luya, calamansi, at iba pang pampalasa habang binabawasan ang asin."
      ),

      "diet",
      "images/lifestyle.jpg"

    ),


    createDetectiveCase(

      "Messenger Message",
      "Neighborhood Group Chat",
      "misleading",

      bilingual(
        "Sea salt and rock salt are natural, so people with hypertension can use unlimited amounts.",
        "Natural ang sea salt at rock salt kaya puwedeng gumamit ng kahit gaano karami ang may high blood."
      ),

      bilingual(
        "Sea salt and rock salt still contain sodium. Excess sodium can contribute to elevated blood pressure.",
        "May sodium pa rin ang sea salt at rock salt. Maaaring magpataas ng hypertension ang sobrang sodium."
      ),

      [
        bilingual(
          "Assumes natural means harmless",
          "Ipinapalagay na ligtas ang lahat ng natural"
        ),
        bilingual(
          "Encourages unlimited salt consumption",
          "Hinihikayat ang sobrang paggamit ng asin"
        )
      ],

      bilingual(
        "Limit added salt regardless of its type.",
        "Limitahan ang dagdag na asin anuman ang uri nito."
      ),

      "diet"

    ),


    createDetectiveCase(

      "Online Advertisement",
      "Healthy Food Delivery PH",
      "verify",

      bilingual(
        "Our special meal is low in sodium and suitable for every person with hypertension.",
        "Mababa raw sa sodium ang aming special meal at angkop para sa lahat ng may hypertension."
      ),

      bilingual(
        "The advertisement does not provide sodium content or ingredients. Individual dietary needs may also differ.",
        "Walang nakasaad na dami ng sodium o mga sangkap. Maaari ring magkakaiba ang pangangailangan sa pagkain ng bawat tao."
      ),

      [
        bilingual(
          "Missing nutrition information",
          "Walang sapat na impormasyon sa sustansiya"
        ),
        bilingual(
          "Broad suitability claim",
          "Sinasabing angkop para sa lahat"
        )
      ],

      bilingual(
        "Request nutrition information and check whether the meal fits your dietary plan.",
        "Alamin ang nutrition information at suriin kung angkop ito sa iyong meal plan."
      ),

      "diet"

    ),


    createDetectiveCase(

      "Health Education Post",
      "Community Active Living",
      "reliable",

      bilingual(
        "Regular physical activity, such as walking when appropriate, can support blood pressure control.",
        "Ang regular at angkop na pisikal na aktibidad, tulad ng paglalakad, ay makatutulong sa pagkontrol ng hypertension."
      ),

      bilingual(
        "Appropriate physical activity is an established part of hypertension management.",
        "Ang angkop na pisikal na aktibidad ay bahagi ng wastong pangangalaga sa hypertension."
      ),

      [
        bilingual(
          "Consistent with established health guidance",
          "Naaayon sa wastong gabay pangkalusugan"
        ),
        bilingual(
          "Recognizes individual activity limitations",
          "Isinasaalang-alang ang kondisyon ng bawat tao"
        )
      ],

      bilingual(
        "Choose a safe activity routine and discuss any restrictions with your healthcare team.",
        "Pumili ng ligtas na ehersisyo at kumonsulta tungkol sa mga limitasyon ng iyong kondisyon."
      ),

      "hypertension"

    ),


    createDetectiveCase(

      "Facebook Post",
      "Fast Health Results PH",
      "misleading",

      bilingual(
        "A healthy diet means you can immediately stop taking your prescribed blood pressure medicine.",
        "Kapag masustansiya na ang pagkain mo, puwede mo nang itigil agad ang maintenance para sa high blood."
      ),

      bilingual(
        "Healthy eating supports treatment but does not automatically remove the need for prescribed medication.",
        "Makatutulong ang masustansiyang pagkain ngunit hindi ito nangangahulugang maaari nang itigil ang gamot."
      ),

      [
        bilingual(
          "Oversimplifies hypertension management",
          "Sobrang pinapasimple ang paggamot sa hypertension"
        ),
        bilingual(
          "Encourages unsupervised treatment changes",
          "Hinihikayat ang pagbabago ng gamot nang walang payo"
        )
      ],

      bilingual(
        "Maintain healthy habits and discuss medication changes with your doctor.",
        "Ipagpatuloy ang malusog na pamumuhay at kumonsulta bago baguhin ang gamot."
      ),

      "hypertension"

    )

  ],


// ==========================================
// CATEGORY 03 - MEDICATION SAFETY
// ==========================================

  medication: [

    createDetectiveCase(

      "Messenger Message",
      "Family Health Advice",
      "misleading",

      bilingual(
        "We both have high blood pressure, so you can take my maintenance medicine instead of getting your own prescription.",
        "Pareho naman tayong may high blood kaya puwede mong inumin ang maintenance ko kahit wala kang sariling reseta."
      ),

      bilingual(
        "Prescription medicines are selected according to individual health needs. Sharing them can cause harm.",
        "Ang gamot ay inirereseta ayon sa kondisyon ng bawat tao. Maaaring makasama ang paggamit ng gamot ng iba."
      ),

      [
        bilingual(
          "Encourages sharing prescription medicine",
          "Hinihikayat ang paggamit ng gamot ng iba"
        ),
        bilingual(
          "Ignores individual treatment needs",
          "Hindi isinasaalang-alang ang kondisyon ng bawat tao"
        )
      ],

      bilingual(
        "Use only medicines prescribed for you and consult a healthcare professional.",
        "Gamitin lamang ang gamot na inireseta para sa iyo at kumonsulta sa doktor."
      ),

      "medication"

    ),


    createDetectiveCase(

      "Online Advertisement",
      "Herbal Wellness Store",
      "verify",

      bilingual(
        "Our herbal supplement is FDA registered and recommended for people with hypertension.",
        "FDA registered daw ang aming herbal supplement at inirerekomenda para sa may hypertension."
      ),

      bilingual(
        "The registration and claimed recommendation must be verified. Registration alone does not establish effectiveness for treating hypertension.",
        "Kailangang kumpirmahin ang registration at rekomendasyon. Ang pagiging registered ay hindi awtomatikong patunay na epektibo ito sa paggamot ng hypertension."
      ),

      [
        bilingual(
          "No verifiable registration details",
          "Walang makumpirmang registration details"
        ),
        bilingual(
          "Unclear medical recommendation",
          "Hindi malinaw ang medikal na rekomendasyon"
        )
      ],

      bilingual(
        "Check official FDA information and ask your doctor or pharmacist before using the product.",
        "Suriin ang opisyal na impormasyon ng FDA at kumonsulta bago gamitin ang produkto."
      ),

      "fda"

    ),


    createDetectiveCase(

      "Health Education Post",
      "Medicine Safety Learning Page",
      "reliable",

      bilingual(
        "If you are unsure about medication instructions, ask a pharmacist or your prescriber before taking the medicine.",
        "Kung hindi malinaw ang tagubilin sa gamot, magtanong muna sa parmasyutiko o doktor bago ito inumin."
      ),

      bilingual(
        "Clarifying medication instructions helps prevent avoidable medication errors.",
        "Ang paglilinaw ng tagubilin ay nakatutulong upang maiwasan ang pagkakamali sa gamot."
      ),

      [
        bilingual(
          "Encourages professional guidance",
          "Hinihikayat ang propesyonal na payo"
        ),
        bilingual(
          "Supports safe medication practices",
          "Nagsusulong ng ligtas na paggamit ng gamot"
        )
      ],

      bilingual(
        "Keep your prescription and ask questions whenever instructions are unclear.",
        "Itago ang iyong reseta at magtanong kapag hindi malinaw ang tagubilin."
      ),

      "medication",
      "images/medication.jpg"

    ),


    createDetectiveCase(

      "Facebook Post",
      "Daily Medicine Hacks",
      "misleading",

      bilingual(
        "Whenever you forget your maintenance medicine, always double your next dose.",
        "Kapag nakalimutan mong uminom ng maintenance, doblehin palagi ang susunod na dosis."
      ),

      bilingual(
        "Missed-dose instructions depend on the specific medicine. Automatically doubling a dose can be harmful.",
        "Depende sa uri ng gamot ang dapat gawin kapag may nakaligtaang dosis. Maaaring makasama ang basta pagdodoble ng gamot."
      ),

      [
        bilingual(
          "Gives one instruction for all medicines",
          "Iisang tagubilin para sa lahat ng gamot"
        ),
        bilingual(
          "Encourages potentially unsafe dosing",
          "Hinihikayat ang posibleng mapanganib na dosis"
        )
      ],

      bilingual(
        "Follow medicine-specific instructions or ask your pharmacist or prescriber.",
        "Sundin ang tagubilin para sa iyong gamot o magtanong sa parmasyutiko o doktor."
      ),

      "medication"

    ),


    createDetectiveCase(

      "Messenger Message",
      "Neighborhood Health Tips",
      "misleading",

      bilingual(
        "Herbal products never interact with maintenance medicines because they are natural.",
        "Hindi nakaaapekto ang herbal products sa maintenance na gamot dahil natural ang mga ito."
      ),

      bilingual(
        "Herbal products may interact with prescribed medicines and cause unwanted effects.",
        "Maaaring magkaroon ng hindi kanais-nais na epekto kapag pinagsabay ang herbal products at iniresetang gamot."
      ),

      [
        bilingual(
          "Claims natural products are always safe",
          "Sinasabing laging ligtas ang natural na produkto"
        ),
        bilingual(
          "Ignores possible medicine interactions",
          "Binabalewala ang epekto ng pagsasabay ng gamot"
        )
      ],

      bilingual(
        "Discuss all supplements with your doctor or pharmacist.",
        "Ipaalam sa doktor o parmasyutiko ang lahat ng supplement na ginagamit."
      ),

      "medication"

    )

  ],


// ==========================================
// CATEGORY 04 - DIGITAL HEALTH LITERACY
// ==========================================

  literacy: [

    createDetectiveCase(

      "Facebook Post",
      "Viral Health Secrets",
      "misleading",

      bilingual(
        "This health tip has 20,000 likes, so it must be medically accurate.",
        "May 20,000 likes ang health tip na ito kaya siguradong tama ito."
      ),

      bilingual(
        "Popularity does not establish medical accuracy. False claims can also receive many reactions.",
        "Hindi patunay ng katotohanan ang maraming likes. Maaari ring sumikat ang maling impormasyon."
      ),

      [
        bilingual(
          "Uses popularity as evidence",
          "Ginagawang ebidensiya ang kasikatan"
        ),
        bilingual(
          "Does not examine medical sources",
          "Hindi sinusuri ang mga sangguniang medikal"
        )
      ],

      bilingual(
        "Check the author, evidence, and original source before trusting a health claim.",
        "Suriin ang may-akda, ebidensiya, at orihinal na sanggunian bago maniwala."
      ),

      "literacy"

    ),


    createDetectiveCase(

      "Messenger Message",
      "Community Group Chat",
      "verify",

      bilingual(
        "Forwarded: A new hypertension guideline was released yesterday. Everyone should follow the new recommendations.",
        "Forwarded: May bagong guideline daw sa hypertension kahapon. Dapat sundin na raw ito ng lahat."
      ),

      bilingual(
        "The message does not identify the issuing organization or provide the original guideline.",
        "Hindi nakasaad kung anong organisasyon ang naglabas nito at walang link sa orihinal na guideline."
      ),

      [
        bilingual(
          "Missing original source",
          "Walang orihinal na sanggunian"
        ),
        bilingual(
          "Unconfirmed publication date",
          "Hindi kumpirmado ang petsa"
        )
      ],

      bilingual(
        "Find the original official publication before acting on or sharing the message.",
        "Hanapin ang orihinal na opisyal na publikasyon bago sundin o ipasa ang mensahe."
      ),

      "literacy"

    ),


    createDetectiveCase(

      "Health Education Post",
      "Digital Health Learning Page",
      "reliable",

      bilingual(
        "Check who wrote a health article, when it was reviewed, and what evidence supports it. Compare it with trusted medical sources.",
        "Alamin kung sino ang sumulat ng health article, kailan ito sinuri, at kung anong ebidensiya ang sumusuporta rito. Ihambing sa mapagkakatiwalaang sanggunian."
      ),

      bilingual(
        "Checking authorship, dates, and evidence is a recommended approach to evaluating health information.",
        "Ang pagsusuri sa may-akda, petsa, at ebidensiya ay wastong paraan ng pagsusuri sa impormasyong pangkalusugan."
      ),

      [
        bilingual(
          "Encourages evidence checking",
          "Hinihikayat ang pagsusuri ng ebidensiya"
        ),
        bilingual(
          "Encourages comparison with trusted sources",
          "Hinihikayat ang paghahambing ng mga sanggunian"
        )
      ],

      bilingual(
        "Apply these checks whenever you encounter an unfamiliar medical claim.",
        "Gamitin ang mga pagsusuring ito kapag may nakitang bagong pahayag tungkol sa kalusugan."
      ),

      "literacy",
      "images/literacy.jpg"

    ),


    createDetectiveCase(

      "Online Advertisement",
      "Exclusive Wellness Solutions",
      "misleading",

      bilingual(
        "Doctors do not want you to know this secret cure. Buy now before this information disappears!",
        "Ayaw ipaalam sa iyo ng mga doktor ang sikretong gamot na ito. Bumili na bago mawala ang impormasyon!"
      ),

      bilingual(
        "The advertisement uses distrust and urgency to pressure users into purchasing without credible evidence.",
        "Gumagamit ang advertisement ng pananakot at pagmamadali upang makahikayat na bumili kahit walang sapat na ebidensiya."
      ),

      [
        bilingual(
          "Uses pressure and urgency",
          "Pinipilit kang bumili agad"
        ),
        bilingual(
          "Makes unsupported conspiracy claims",
          "Gumagawa ng paratang na walang sapat na patunay"
        )
      ],

      bilingual(
        "Do not purchase based on pressure. Verify the product and its claims first.",
        "Huwag bumili dahil lamang sa pamimilit. Suriin muna ang produkto at mga pahayag nito."
      ),

      "literacy"

    ),


    createDetectiveCase(

      "Facebook Post",
      "Community Health Announcements",
      "verify",

      bilingual(
        "A person claiming to be a medical specialist recommends a new supplement for hypertension, but provides no credentials or references.",
        "May taong nagsasabing espesyalista siya at nagrerekomenda ng bagong supplement para sa hypertension, ngunit walang ipinakitang kredensiyal o sanggunian."
      ),

      bilingual(
        "The person's qualifications and the product's claimed benefits cannot be established from the available information.",
        "Hindi makumpirma ang kwalipikasyon ng tao at ang sinasabing benepisyo ng produkto mula sa impormasyong ibinigay."
      ),

      [
        bilingual(
          "Unverified professional credentials",
          "Hindi kumpirmado ang kwalipikasyon"
        ),
        bilingual(
          "Missing supporting evidence",
          "Walang sapat na ebidensiya"
        )
      ],

      bilingual(
        "Verify the person's credentials and consult trusted medical resources before acting.",
        "Kumpirmahin ang kwalipikasyon at suriin ang mapagkakatiwalaang sanggunian bago gumawa ng desisyon."
      ),

      "literacy"

    )

  ]

};
