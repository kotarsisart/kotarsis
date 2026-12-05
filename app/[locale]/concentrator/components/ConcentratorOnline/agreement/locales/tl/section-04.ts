import type { AgreementSection } from "../../types";

export const section04 = [
  {
    id: "4.1.1",
    title: "Mga pangkalahatang kinakailangan sa paghahanda",
    paragraphs: [
      "Bago simulan ang Sesyon, dapat tiyakin ng Gumagamit ang mga kondisyong nagpapahintulot sa pakikipag-ugnayan sa \"Device\".",
      "Ang paghahanda ay itinuturing na naisagawa sa loob ng mga posibilidad na aktuwal na magagamit ng Gumagamit. Ang kawalan ng kakayahang magbigay ng perpektong mga kondisyon ay hindi humahadlang sa pagsisimula ng Sesyon, ngunit maaaring isaalang-alang sa kasunod na pagtatasa ng mga pangyayari nito.",
    ],
  },
  {
    id: "4.1.2",
    title: "Pagsusuri sa kahandaan ng interface",
    paragraphs: [
      "Obligado ang Gumagamit na tiyaking magagamit at wastong ipinapakita ang mga pangunahing elemento ng kontrol.",
      "Isinasagawa ang pagsusuri sa pamamagitan ng karaniwang biswal na pag-inspeksiyon sa interface. Hindi kinakailangang kumpirmahin ng Gumagamit ang panloob na estado ng mga bahagi ng software na hindi niya maaaring ma-access; ang kawalan ng nakikitang error ay hindi gumagarantiya na walang nakatagong error.",
    ],
  },
  {
    id: "4.1.3",
    title: "Pagtukoy sa layunin ng konsentrasyon",
    paragraphs: [
      "Bago ang activation, inirerekomendang magtakda ng gawaing pagtutuunan ng atensiyon.",
      "Maaaring buuin ang layunin sa isip lamang at hindi kinakailangang ilagay ito sa interface. Pinahihintulutan ang kawalan ng katiyakan sa layunin, ngunit hindi nito inaalis ang pangangailangang tukuyin kung nagkaroon ng intensiyong tukuyin ito.",
    ],
  },
  {
    id: "4.1.4",
    title: "Paunang pagtatasa ng mga salik na nakagagambala",
    paragraphs: [
      "Dapat tukuyin ng Gumagamit, hangga't maaari, ang mga pangyayaring maaaring makahadlang sa konsentrasyon.",
      "Maaaring kabilang sa mga pangyayaring ito ang mga panlabas na tunog, mensahe, ibang gawain, at sariling mga kaisipan ng Gumagamit. Ang kawalan ng natukoy na mga salik na nakagagambala ay hindi nagpapatunay na hindi lilitaw ang mga ito pagkatapos ng activation.",
    ],
  },
  {
    id: "4.1.5",
    title: "Pagkumpirma ng kahandaang maghanda",
    paragraphs: [
      "Sa pagsisimula ng paghahanda, kinukumpirma ng Gumagamit na mayroon siyang sapat na antas ng kahandaan upang isagawa ang mga aksiyong paghahanda.",
      "Ang mismong pagsisimula ng mga aksiyong paghahanda ay kinikilalang paunang kumpirmasyon ng kahandaan para sa mga ito. Kung nagsimula ang Gumagamit ng paghahanda para lamang suriin ang sarili niyang kahandaan, ang nasabing pagsusuri ay itinuturing na bahagi ng paghahanda.",
    ],
  },
  {
    id: "4.2.1",
    title: "Mga kondisyon para pahintulutan ang activation",
    paragraphs: [
      "Pinahihintulutan ang activation pagkatapos maibigay ang mga kinakailangang kondisyon ng access at matanggap ang Kasunduan.",
      "Ang pahintulot sa activation ay hindi nangangailangan ng hiwalay na awtorisasyon mula sa Kumpanya kung nagbibigay ang interface ng access sa button ng pagsisimula. Ang teknikal na posibilidad na pindutin ang button ay hindi pumapalit sa pagsang-ayon sa Kasunduan kapag kinakailangan ang gayong pagsang-ayon sa ilalim ng mga kondisyon ng access.",
    ],
  },
  {
    id: "4.2.2",
    title: "Legal na kabuluhan ng pagpindot sa button",
    paragraphs: [
      "Ang pagpindot sa button ay itinuturing na aksiyong may legal na kabuluhan alinsunod sa punto 1.5.3.",
      "Ang activation ng \"Device\" ay itinuturing na hiwalay na aksiyon ng Gumagamit matapos sumapit ang legal na sandali ng pagtanggap sa Kasunduan na tinukoy sa punto 1.5.3. Ang muling pagpindot ay hindi itinuturing na muling pagpasok sa Kasunduan.",
    ],
  },
  {
    id: "4.2.3",
    title: "Pagkumpirma ng intensiyong i-activate ang \"Device\"",
    paragraphs: [
      "Ang katotohanan ng activation ay kinikilalang sapat na kumpirmasyon ng intensiyong magsimula ng sesyon ng konsentrasyon.",
      "Hindi kinakailangan ang hiwalay na pasalita o nakasulat na pahayag ng intensiyon upang kilalanin ang activation. Ang kasunod na pagtanggi na nagkaroon ng intensiyon ay hindi nagpapawalang-bisa sa teknikal na naitalang pagsisimula, ngunit maaaring isaalang-alang sa pagtukoy sa mga pangyayari ng activation.",
    ],
  },
  {
    id: "4.2.4",
    title: "Activation nang walang intensiyon",
    paragraphs: [
      "Ang hindi sinasadyang activation ay lumilikha ng mga itinakdang kahihinatnan hanggang sa sandali ng pagwawakas nito.",
      "Ang hindi sinasadyang pagdampi, maling pagpili ng elemento ng kontrol, o iba pang aksiyong hindi sinadya ay hindi ginagawang hindi nagsimula ang isang Sesyong nagsimula na. Gayunman, ang pagiging aksidente ay hindi itinuturing na patunay ng sinasadyang paglabag sa obligasyong magpokus.",
    ],
  },
  {
    id: "4.2.5",
    title: "Pagtatala sa sandali ng pagsisimula ng Sesyon",
    paragraphs: [
      "Ang simula ng Sesyon ay ang sandaling lumipat ang \"Device\" sa aktibong estado, anuman ang pansariling pagdama ng Gumagamit.",
      "Ang kinikilalang sandali ng pagsisimula ay ang pagtatala ng interface sa paglipat sa aktibong estado, hindi ang sandaling naramdaman ng Gumagamit na nagsimula ang Sesyon. Kung magkaiba ang dalawang sandaling ito, ang teknikal na naitatag na pangyayari ang mananaig para sa pagbibilang ng oras.",
    ],
  },
  {
    id: "4.3.1",
    title: "Pangkalahatang pamamaraan ng muling pakikipag-ugnayan",
    paragraphs: [
      "Ang muling pagpindot sa button habang nasa aktibong estado ay itinuturing na kahilingang wakasan ang kasalukuyang Sesyon.",
      "Kung ang aktibong Sesyon ay winawakasan sa pamamagitan ng pagpindot sa parehong button, ang gayong pagpindot ay itinuturing na command na huminto. Ang aksiyong isinagawa matapos matapos ang Sesyon ay tinatasa batay sa aktuwal na estado ng interface sa sandali ng pagtatala rito.",
    ],
  },
  {
    id: "4.3.2",
    title: "Pagiging pinahihintulutan ng maagang pagwawakas",
    paragraphs: [
      "May karapatan ang Gumagamit na wakasan ang Sesyon bago lumipas ang itinakdang tagal.",
      "Ang maagang pagwawakas ay isang pinahihintulutang paraan ng pamamahala sa Sesyon at hindi mismo nagpapahiwatig ng paglabag. Ang mga dahilan at dalas nito ay maaaring hiwalay na isaalang-alang sa pagtatasa ng paggamit ng mga karapatan nang may mabuting hangarin alinsunod sa Seksyon III.",
    ],
  },
  {
    id: "4.3.3",
    title: "Muling pagpindot nang walang pagbabago sa intensiyon",
    paragraphs: [
      "Ang pagpindot sa button ay maaaring magkaroon ng mga legal na kahihinatnan kahit hindi nilayon ng Gumagamit na baguhin ang estado ng \"Device\".",
      "Ang legal na kabuluhan ng naitalang pagpindot ay tinutukoy ng resulta nito sa interface, hindi lamang ng panloob na intensiyon ng Gumagamit. Kung walang naganap na pagbabago sa estado, ang ipinapalagay na intensiyong baguhin ito ay hindi itinuturing na nakumpletong operasyon.",
    ],
  },
  {
    id: "4.3.4",
    title: "Mga kahihinatnan ng maraming pagpindot",
    paragraphs: [
      "Ang magkakasunod na pagpindot ay itinuturing na magkakahiwalay na aksiyon kung naitala ng interface ang kaukulang pagbabago ng estado.",
      "Ang ilang mabilis na pagpindot ay hindi awtomatikong bumubuo ng katumbas na bilang ng magkakahiwalay na Sesyon. Tanging ang mga paglipat ng estado na aktuwal na naproseso ng interface ang isinasaalang-alang; ang mga hindi kumpirmadong paglipat ay nananatiling ipinapalagay lamang.",
    ],
  },
  {
    id: "4.3.5",
    title: "Palagay ng kamalayan sa inuulit na aksiyon",
    paragraphs: [
      "Ang Gumagamit ay itinuturing na may kamalayan sa mga kahihinatnan ng muling pagpindot kahit ginawa niya ito dahil sa nakasanayan.",
      "Ang palagay ng kamalayan ay tumutukoy sa pagkilala sa mga kahihinatnan ng aksiyon, ngunit hindi nito pinatutunayan na aktuwal na alam ng Gumagamit ang bawat teknikal na proseso. Ang nakasanayang pagpindot ay maaaring kilalaning may kamalayan para sa mga layunin ng pamamaraan kahit walang sinasadyang pag-iisip tungkol dito.",
    ],
  },
  {
    id: "4.4.1",
    title: "Itinakdang karaniwang tagal ng Sesyon",
    paragraphs: [
      "Ang karaniwang tagal ng sesyon ng konsentrasyon ay 180 segundo.",
      "Ang itinakdang tagal ay tatlong minuto at tumutukoy sa paraan ng paggana ng interface. Hindi nito tinutukoy ang sapilitang tagal ng aktuwal na konsentrasyon at hindi ito nagtatakda ng pinakamababang panahong kinakailangan upang makamit ang resulta.",
    ],
  },
  {
    id: "4.4.2",
    title: "Pamamaraan ng pagkalkula ng oras",
    paragraphs: [
      "Ang tagal ay tinutukoy sa pamamagitan ng \"Device\" nang isinasaalang-alang ang mga probisyon tungkol sa mga anomalya sa oras na itinakda sa punto 11.4.1.",
      "Ang pagkalkula ng oras ay isinasagawa sa pamamagitan ng \"Device\" alinsunod sa pamamaraan ng pagsusuri sa mga anomalya sa oras na itinakda sa punto 11.4.1. Ang pagkakaiba ng ipinapakitang oras at ng pansariling pakiramdam sa paglipas nito ay hindi mismo nagpapatunay na may anomalya.",
    ],
  },
  {
    id: "4.4.3",
    title: "Tuloy-tuloy na pagtakbo ng Sesyon",
    paragraphs: [
      "Patuloy na binibilang ang oras alinsunod sa lohika ng timer, anuman ang pansariling pakiramdam tungkol sa bilis ng paglipas nito.",
      "Ang pagtakbo ng Sesyon ay tinutukoy ng estado ng pagbibilang ng oras, hindi ng tuloy-tuloy na pagmamasid ng Gumagamit sa screen. Ang pagkagambala ng atensiyon dahil sa mismong timer ay hindi nagpapahinto sa oras at hindi lumilikha ng karagdagang panahong dapat ibawas.",
    ],
  },
  {
    id: "4.4.4",
    title: "Legal na katayuan ng mga pansamantalang marka",
    paragraphs: [
      "Ang mga ipinapakitang panukat ng oras ay kinikilalang impormasyong nagbibigay-kaalaman tungkol sa pagtakbo ng Sesyon.",
      "Ang mga pansamantalang marka ay nagpapakita ng estado ng itinakdang pagbibilang ng oras at hindi mga resulta ng pagsukat sa atensiyon. Kahit ang eksaktong kaalaman sa natitirang oras ay hindi nangangahulugang wastong natukoy ng Gumagamit ang antas ng sarili niyang konsentrasyon.",
    ],
  },
  {
    id: "4.4.5",
    title: "Mga kahihinatnan ng paglipas ng itinakdang panahon",
    paragraphs: [
      "Pagkatapos ng pagbibilang ng oras, lumilipat ang \"Device\" sa itinakdang huling estado, na hindi mismo nagpapatunay ng aktuwal na pagtaas ng konsentrasyon.",
      "Sa paglipas ng itinakdang agwat ng panahon, nagtatapos ang Sesyon alinsunod sa lohika ng interface. Ang pagtatapos ay nagpapatunay na natapos ang pamamaraan ng pagbibilang ng oras, ngunit hindi nagsisilbing hiwalay na patunay ng matagumpay na pagkumpleto sa gawaing pinili ng Gumagamit.",
    ],
  },
  {
    id: "4.5.1",
    title: "Mga batayan ng pagwawakas ng Sesyon",
    paragraphs: [
      "Nagtatapos ang Sesyon sa inisyatiba ng Gumagamit, sa paglipas ng oras, o dahil sa mga teknikal na pangyayari.",
      "Ang batayan ng pagwawakas ay tinutukoy ayon sa magagamit na mga palatandaan, kabilang ang command ng Gumagamit, pagtatapos ng pagbibilang ng oras, o teknikal na kawalan ng access. Kung hindi matukoy ang dahilan, pinahihintulutang uriin ang pagwawakas bilang hindi nalinawan nang hindi ito kinikilalang basta-bastang naganap.",
    ],
  },
  {
    id: "4.5.2",
    title: "Maagang pagwawakas sa inisyatiba ng Gumagamit",
    paragraphs: [
      "May karapatan ang Gumagamit na ihinto ang \"Device\" nang hindi kinakailangang ipaliwanag ang mga dahilan.",
      "Hindi obligado ang Gumagamit na magbigay sa Kumpanya ng paliwanag para sa bawat maagang pagtatapos. Ang kawalan ng paliwanag ay hindi maaaring palitan ng inimbentong dahilan, bagaman ang mismong katotohanan ng maagang paghinto ay maaaring isaalang-alang sa loob ng mga itinakdang pamamaraan ng pagtatasa.",
    ],
  },
  {
    id: "4.5.3",
    title: "Pagkakaiba ng paghinto at pansamantalang paghinto",
    paragraphs: [
      "Ang pagwawakas ng aktibong estado ay hindi nangangahulugan ng pag-iral ng hiwalay na pause mode.",
      "Kung walang pause function ang interface, ang paghinto ay hindi lumilikha ng karapatang ipagpatuloy ang dating pagbibilang mula sa na-save na sandali. Ang intensiyong pansamantalang ihinto ang Sesyon sa isip lamang ay hindi lumilikha ng teknikal na mode ng pansamantalang paghinto.",
    ],
  },
  {
    id: "4.5.4",
    title: "Pagpapanatili ng mga kahihinatnan pagkatapos ng paghinto",
    paragraphs: [
      "Ang pagtigil ng paggana ng interface ay hindi nagpapawalang-bisa sa mga kahihinatnan ng paggamit na naganap na.",
      "Ang mga kahihinatnan ng mga aksiyong nagkaroon na ng bisa sa ilalim ng Kasunduan ay nananatili. Hindi ito nangangahulugan ng pagpapatuloy ng teknikal na paggana ng \"Device\" matapos itong ihinto o ng paglitaw ng mga bagong pangyayari nang walang itinakdang batayan.",
    ],
  },
  {
    id: "4.5.5",
    title: "Muling pagsisimula pagkatapos ng pagwawakas",
    paragraphs: [
      "Ang bagong pagsisimula ay itinuturing na hiwalay na Sesyon kung hindi itinakda ng interface ang pagpapatuloy ng nauna.",
      "Ang muling activation pagkatapos ng paghinto ay nagsisimula ng bagong pagbibilang ng oras kung walang ibang itinakdang pag-uugali ang interface. Ang pagkakaroon ng dating layunin ng konsentrasyon ay hindi awtomatikong nagsasama sa dalawang magkahiwalay na Sesyon bilang isang tuloy-tuloy na Sesyon.",
    ],
  },
  {
    id: "4.6.1",
    title: "Pangkalahatang kahulugan ng pagkagambala ng atensiyon",
    paragraphs: [
      "Ang pagkagambala ng atensiyon ay ang pagbabago sa direksiyon ng atensiyon kaugnay ng layunin ng kasalukuyang Sesyon.",
      "Maaaring panandalian, hindi sinasadya, o dulot ng mga pangyayaring wala sa kontrol ng Gumagamit ang pagkagambala ng atensiyon. Hindi ito natutukoy batay lamang sa kawalan ng aksiyon sa interface, sapagkat maaaring maganap ang konsentrasyon nang walang anumang pagpindot.",
    ],
  },
  {
    id: "4.6.2",
    title: "Mga pamantayan sa pagiging pinahihintulutan ng pagkagambala",
    paragraphs: [
      "Ang pagiging pinahihintulutan ng pagkagambala ng atensiyon ay tinutukoy nang isinasaalang-alang ang konsentrasyong kinikilala sa legal na paraan na itinakda sa punto 1.3.2.",
      "Sa pagtatasa ng pagiging pinahihintulutan, isinasaalang-alang ang kahulugan ng konsentrasyong kinikilala sa legal na paraan mula sa punto 1.3.2. Ang paglipat ng atensiyon ay hindi palaging nangangahulugan ng pagwawakas ng konsentrasyon kung pinahihintulutan ng kaukulang mga pamantayan ang bagong pinagtutuunan ng atensiyon.",
    ],
  },
  {
    id: "4.6.3",
    title: "Mga eksepsiyon sa obligasyong panatilihin ang tuloy-tuloy na konsentrasyon",
    paragraphs: [
      "Kabilang sa mga pinahihintulutang eksepsiyon ang mga aksiyong obhetibong kinakailangan, pag-iwas sa panganib, at mga pangyayaring tahasang itinakda ng Kasunduan.",
      "Ang mga aksiyong kinakailangan upang maiwasan ang panganib, matugunan ang mga agarang pangangailangan, at tumugon sa mga pangyayaring may obhetibong kabuluhan ay kinikilalang mga eksepsiyon sa obligasyong panatilihin ang konsentrasyon na itinakda sa punto 3.2.2. Walang karapatan ang Kumpanya na hinging ipagpatuloy ang Sesyon kapalit ng kaligtasan ng Gumagamit o ng ibang tao.",
    ],
  },
  {
    id: "4.6.4",
    title: "Mga hindi pinahihintulutang pagkagambala ng atensiyon",
    paragraphs: [
      "Ang sinasadyang paglipat ng atensiyon sa ibang gawaing walang kaugnayan ay maaaring ituring na paglabag sa pamamaraan ng paggamit.",
      "Ang sinasadyang paglipat ng atensiyon sa gawaing walang kaugnayan ay maaaring isaalang-alang bilang paglabag sa pamamaraan ng pagsasagawa ng Sesyon kung may sapat na batayan. Ang simpleng paglitaw ng ibang kaisipan ay hindi nagpapatunay ng sinasadyang pagkagambala ng atensiyon at hindi nangangailangan ng hiwalay na pag-amin ng kasalanan.",
    ],
  },
  {
    id: "4.6.5",
    title: "Pagkagambala ng atensiyon dahil sa mga notification ng \"Device\"",
    paragraphs: [
      "Ang pagbabasa sa mga notification ng mismong Concentrator™ Online ay hindi nagpapalaya sa Gumagamit mula sa obligasyong panatilihin ang konsentrasyon.",
      "Ang mga notification na ipinapakita ng mismong Concentrator™ Online ay maaaring mangailangan ng atensiyon ng Gumagamit, ngunit ang katotohanang nagmula ang mga ito sa \"Device\" ay hindi awtomatikong lumilikha ng eksepsiyon sa obligasyong magpokus. Ang pangangailangang basahin ang isang mensahe ay tinatasa nang hiwalay sa obligasyong huwag magambala ng mensaheng iyon.",
    ],
  },
  {
    id: "4.7.1",
    title: "Legal na katayuan ng standby mode",
    paragraphs: [
      "Ang standby mode ay kinikilalang hiwalay na estado ng \"Device\" na hindi isang sesyon ng konsentrasyon.",
      "Saklaw ng standby mode ang estado ng interface bago magsimula at pagkatapos magwakas ang Sesyon, kapag walang aktibong pagbibilang ng oras. Ang pagkakaroon nito ay hindi nagpapatunay ng pagsisimula ng konsentrasyon o ng pagtanggi rito.",
    ],
  },
  {
    id: "4.7.2",
    title: "Mga pinahihintulutang aksiyon bago ang activation",
    paragraphs: [
      "May karapatan ang Gumagamit na magsagawa ng mga aksiyong paghahanda nang hindi sinisimulan ang pagbibilang ng oras.",
      "May karapatan ang Gumagamit na pumili ng gawain, suriin ang mga elemento ng kontrol, at alisin ang mga pangyayaring nakagagambala nang hindi sinisimulan ang timer. Maaaring ituring na paghahanda ang gayong mga aksiyon kahit hindi humantong ang paghahanda sa kasunod na activation.",
    ],
  },
  {
    id: "4.7.3",
    title: "Obligasyong panatilihin ang potensiyal na kahandaan",
    paragraphs: [
      "Inirerekomenda sa Gumagamit na panatilihin ang mga kondisyong nagbibigay-daan sa posibleng activation sa hinaharap.",
      "Ang rekomendasyong panatilihin ang kahandaan ay hindi lumilikha ng obligasyong manatili sa harap ng screen sa lahat ng oras. Kung nawala ang kahandaan ng Gumagamit habang sinusubukan niyang panatilihin ito, ang pangyayaring iyon ay hindi nangangahulugan ng awtomatikong paglabag sa standby mode.",
    ],
  },
  {
    id: "4.7.4",
    title: "Hindi pagkilos sa standby mode",
    paragraphs: [
      "Ang kawalan ng aksiyon ay hindi mismo kinikilalang paggamit ng \"Device\" maliban kung may ibang itinakda ang mga espesyal na probisyon.",
      "Ang kawalan ng pakikipag-ugnayan sa standby mode ay hindi katumbas ng aktibong Sesyon at hindi bumubuo ng tagal ng konsentrasyong maaaring bilangin. Gayunman, maaari itong ituring na hiwalay na pangyayari kung may mga espesyal na probisyong namamahala sa hindi pagkilos.",
    ],
  },
  {
    id: "4.8.1",
    title: "Paggamit nang walang direktang pagmamasid",
    paragraphs: [
      "Maaaring ipagpatuloy ng Gumagamit ang Sesyon nang hindi minamasdan ang interface kung teknikal na nagpapatuloy ang paggana ng \"Device\".",
      "Kung napapanatili ang teknikal na estado ng Sesyon, ang kawalan ng biswal na pakikipag-ugnayan sa interface ay hindi nagpapahinto sa pagbibilang ng oras. Ang kawalan ng kakayahang makita ang screen ay hindi nagpapatunay ng pagkakaroon o kawalan ng konsentrasyon sa kaukulang panahon.",
    ],
  },
  {
    id: "4.8.2",
    title: "Paggamit ng \"Device\" nang hindi nakakamit ang konsentrasyon",
    paragraphs: [
      "Ang kawalan ng konsentrasyon ay hindi awtomatikong nangangahulugan na walang naganap na paggamit.",
      "Ang katotohanan ng paggamit ay tinutukoy batay sa pakikipag-ugnayan sa interface at sa estado ng Sesyon, hindi lamang sa nakamit na epekto. Ang nabigong pagtatangkang magpokus ay maaari pa ring maging ganap na kaso ng paggamit ng \"Device\".",
    ],
  },
  {
    id: "4.8.3",
    title: "Konsentrasyon nang hindi ginagamit ang \"Device\"",
    paragraphs: [
      "Ang sariling pagsisikap ng Gumagamit na magpokus ay hindi itinuturing na Sesyon ng Concentrator™ Online.",
      "Ang konsentrasyong nakamit nang hindi ina-activate ang Concentrator™ Online ay hindi lumilikha ng teknikal na pangyayari ng Sesyon. Maaaring magkaroon ng hiwalay na halaga ang resulta nito para sa Gumagamit, ngunit hindi ito awtomatikong isinasama sa estadistika ng mga naisagawang Sesyon.",
    ],
  },
  {
    id: "4.8.4",
    title: "Sabay-sabay na paggamit ng ilang instance",
    paragraphs: [
      "Sa pakikipag-ugnayan sa ilang instance ng interface, maaaring bilangin nang hiwalay ang bawat Sesyon.",
      "Ang pagbubukas ng ilang tab o window ay hindi kinakailangang nangangahulugan ng pagsasagawa ng ilang Sesyon: isinasaalang-alang ang aktuwal na estado ng bawat instance ng interface. Hindi obligado ang Kumpanya na pagsamahin ang mga tagal ng mga ito nang walang itinakdang pamamaraan.",
    ],
  },
  {
    id: "4.8.5",
    title: "Imposibilidad na matukoy ang katotohanan ng paggamit",
    paragraphs: [
      "Kung hindi sapat ang impormasyon, may karapatan ang Kumpanya na uriin ang pangyayari bilang ipinapalagay na paggamit nang hindi ito kinikilalang napatunayan.",
      "Kung hindi sapat ang magagamit na impormasyon upang kumpirmahin ang pagsisimula o ang kawalan nito, maaaring bigyan ang pangyayari ng katayuang ipinapalagay na paggamit. Nilayon ang ganitong pag-uuri upang tukuyin ang kawalan ng katiyakan at hindi ito pumapalit sa patunay ng aktuwal na paggamit.",
    ],
  },
] satisfies AgreementSection;
