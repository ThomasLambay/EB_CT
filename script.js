const DEBUG = false;
const SCENARIOS_PER_PARTICIPANT = Infinity;
const DEBRIEFING_URL = 'https://www.dropbox.com/scl/fi/s7zgcfbll9dii3x28x2j8/D-briefing.pdf?rlkey=wrbby5i56ibahmxwcn0b3pfwq&st=rm7yumpm&dl=0';
const CONTACT_EMAIL = 'claire-thais.fantin@uclouvain.be';
const DATAPIPE_ID = 'bs6iZSyFwoba';

const jsPsych = initJsPsych({
  on_finish: function () { saveData(); }
});

const SUBJECT_ID = jsPsych.randomization.randomID(10);

const SCALES_ORDER = jsPsych.randomization.shuffle(['dominance', 'pvq', 'sop']);

let STUDY_ORDER = null;

jsPsych.data.addProperties({
  subject_id: SUBJECT_ID,
  scales_order: SCALES_ORDER.join('>')
});

const LIKERT7_AGREE = ['1<span class="lk-sep"> – </span><br>Pas du tout d\'accord', '2', '3', '4', '5', '6', '7<span class="lk-sep"> – </span><br>Tout à fait d\'accord'];
const LIKERT7_CONTROL = ['1<span class="lk-sep"> – </span><br>Aucun contrôle', '2', '3', '4', '5', '6', '7<span class="lk-sep"> – </span><br>Contrôle total'];
const LIKERT6_PVQ = ['1<span class="lk-sep"> – </span><br>Pas du tout comme moi', '2<span class="lk-sep"> – </span><br>Pas comme moi', '3<span class="lk-sep"> – </span><br>Un peu comme moi',
                     '4<span class="lk-sep"> – </span><br>Moyennement comme moi', '5<span class="lk-sep"> – </span><br>Comme moi', '6<span class="lk-sep"> – </span><br>Tout à fait comme moi'];

const DOMINANCE_ITEMS = [
  { name: 'dom1', prompt: 'Je pense que j’apprécierais avoir de l’autorité sur d’autres personnes.' },
  { name: 'dom2', prompt: 'Si l’opportunité se présente, je ferais un bon leader.' },
  { name: 'dom3', prompt: 'Je pense être habituellement un bon leader dans mon groupe.' },
  { name: 'dom4', prompt: 'J’aime planifier des choses et décider ce que d’autres personnes devraient faire.' },
  { name: 'dom5', prompt: 'J’aime donner des ordres et faire bouger les choses.' },
  { name: 'dom6', prompt: 'Les gens sont attentifs à ce que je dis.' },
  { name: 'dom7', prompt: 'Quand un groupe auquel j’appartiens planifie une activité, je préfère la diriger moi-même au lieu de seulement aider et laisser quelqu’un d’autre l’organiser.' }
];

const SOP_ITEMS = [
  { name: 'sop1', prompt: 'Je peux faire en sorte que les autres m’écoutent.' },
  { name: 'sop2', prompt: 'Mes souhaits n’ont pas beaucoup de poids.' },
  { name: 'sop3', prompt: 'Je peux obtenir que les autres fassent ce que je veux.' },
  { name: 'sop4', prompt: 'Même si je les exprime, mes points de vue ont peu d’influence.' },
  { name: 'sop5', prompt: 'Je pense que j’ai beaucoup de pouvoir.' },
  { name: 'sop6', prompt: 'Mes idées et mes opinions sont souvent ignorées.' },
  { name: 'sop7', prompt: 'Même quand j’essaie, je n’arrive pas à obtenir ce que je veux.' },
  { name: 'sop8', prompt: 'Si je le veux, c’est moi qui prends les décisions.' }
];

const PVQ_ITEMS = [
  { name: 'pod1',
    m: 'Il est important pour lui que les autres fassent ce qu’il leur dit de faire.',
    f: 'Il est important pour elle que les autres fassent ce qu’elle leur dit de faire.' },
  { name: 'pod2',
    m: 'Il est important pour lui d’avoir du pouvoir afin de faire faire les autres ce qu’il souhaite.',
    f: 'Il est important pour elle d’avoir du pouvoir afin de faire faire les autres ce qu’elle souhaite.' },
  { name: 'pod3',
    m: 'Il est important pour lui d’être celui qui dit aux autres quoi faire.',
    f: 'Il est important pour elle d’être celle qui dit aux autres quoi faire.' },
  { name: 'por1',
    m: 'Il est important pour lui d’avoir le pouvoir que l’argent peut apporter.',
    f: 'Il est important pour elle d’avoir le pouvoir que l’argent peut apporter.' },
  { name: 'por2',
    m: 'Il est important pour lui d’être fortuné.',
    f: 'Il est important pour elle d’être fortunée.' },
  { name: 'por3',
    m: 'Il est important pour lui de posséder des objets chers qui montrent sa richesse.',
    f: 'Il est important pour elle de posséder des objets chers qui montrent sa richesse.' },
  { name: 'unc1',
    m: 'Il est important pour lui que les personnes faibles et vulnérables dans la société soient protégées.',
    f: 'Il est important pour elle que les personnes faibles et vulnérables dans la société soient protégées.' },
  { name: 'unc2',
    m: 'Il est important pour lui que chaque personne dans le monde ait des opportunités égales dans la vie.',
    f: 'Il est important pour elle que chaque personne dans le monde ait des opportunités égales dans la vie.' },
  { name: 'unc3',
    m: 'Il est important pour lui que chacun soit traité justement, même les personnes qu’il ne connait pas.',
    f: 'Il est important pour elle que chacun soit traité justement, même les personnes qu’elle ne connait pas.' },
  { name: 'bed1',
    m: 'Il est important pour lui que les personnes qu’il connait aient pleinement confiance en lui.',
    f: 'Il est important pour elle que les personnes qu’elle connait aient pleinement confiance en elle.' },
  { name: 'bed2',
    m: 'Il est important pour lui d’être un ami fiable et digne de confiance.',
    f: 'Il est important pour elle d’être une amie fiable et digne de confiance.' },
  { name: 'bed3',
    m: 'Il est important pour lui que tous ses amis et sa famille puissent complètement compter sur lui.',
    f: 'Il est important pour elle que tous ses amis et sa famille puissent complètement compter sur elle.' }
];

const PVQ_VERSION_BY_GENDER = { femme: 'f', homme: 'm' };
let PVQ_VERSION = 'f';

const ATTENTION = {
  attention_1: { prompt: 'Cette question sert à vérifier votre attention : veuillez cocher la réponse « 2 ».', expected: 2 },
  attention_2: { prompt: 'J’ai tendance à voir mon pouvoir en termes d’<b>opportunités</b> / de <b>responsabilités</b> de lire attentivement chaque phrase : pour celle-ci, je coche donc la réponse « 6 ».', expected: 6 }
};

function withAttentionCheck(scale, name, labels) {
  const items = scale.questions;
  scale.questions = () => items().concat([{ prompt: ATTENTION[name].prompt, name: name, labels: labels, required: true }]);
  const finish = scale.on_finish;
  scale.on_finish = function (data) {
    finish(data);
    recordAttention(name, data);
  };
  return scale;
}

function recordAttention(name, data) {
  if (!data.response || !(name in data.response)) return;
  const value = data.response[name] + 1;
  jsPsych.data.addProperties({ [name]: value, [name + '_pass']: value === ATTENTION[name].expected });
}
function pvqItems() {
  return PVQ_ITEMS.map(it => ({ name: it.name, prompt: it[PVQ_VERSION] }));
}

function bipolar7(low, high) {
  return [`1<span class="lk-sep"> – </span><br>${low}`, '2', '3', '4', '5', '6', `7<span class="lk-sep"> – </span><br>${high}`];
}

const CONSTRUAL_ITEMS = [
  { name: 'cop1',
    prompt: 'J’ai tendance à voir mon pouvoir en termes d’<b>opportunités</b> / de <b>responsabilités</b> d’influencer les autres (par exemple, dire aux autres quoi faire).',
    labels: bipolar7('Opportunités', 'Responsabilités') },
  { name: 'cop2',
    prompt: 'J’ai tendance à voir mon pouvoir en termes de <b>possibilités</b> / d’<b>obligations</b> de prendre des décisions.',
    labels: bipolar7('Possibilités', 'Obligations') },
  { name: 'cop3',
    prompt: 'J’ai tendance à voir mon pouvoir en termes d’<b>opportunités</b> / de <b>responsabilités</b> d’atteindre certains objectifs.',
    labels: bipolar7('Opportunités', 'Responsabilités') }
];

const SCENARIOS = [
  {
    id: 'cristaux', name: 'Charlie',
    belief: 'Certains problèmes de santé peuvent être soignés par des cristaux énergétiques.',
    claim: 'les douleurs chroniques peuvent être soignées avec des cristaux énergétiques',
    text: [
      "Charlie croit que les douleurs chroniques peuvent être soignées avec des cristaux énergétiques. Charlie souffre de douleurs chroniques au dos depuis plusieurs années sans que des professionnels de santé ne trouvent de cause ou de traitement efficace. Il y a quelques semaines, Charlie est tombé·e sur une vidéo sur les réseaux sociaux d'un influenceur bien-être, qui affirmait que les douleurs chroniques pouvaient résulter d'un dysfonctionnement énergétique que les cristaux pouvaient réparer. L'influenceur promouvait également une application qui mettait en relation les utilisateurs avec des guérisseurs offrant des traitements énergétiques basés sur les cristaux.",
      "Charlie a installé cette application et a réservé une séance après laquelle ses douleurs de dos ont nettement diminué. Depuis lors, Charlie a continué de porter des cristaux et la douleur n'est jamais revenue dans la même mesure.",
      "Charlie a reçu peu d'enseignements en matière de médecine et de recherche scientifique et n'est donc pas formé·e pour évaluer des preuves scientifiques. De plus, Charlie ignore qu'une amélioration après un traitement ne signifie pas forcément que c'est le traitement qui l'a causée, car elle peut résulter du simple fait de croire en l'efficacité d'une intervention (effet placebo).",
      "Le partenaire de Charlie est préoccupé quant à l'argent que Charlie a dépensé pour ces traitements pseudoscientifiques et affirme qu'il n'y a aucune preuve que les cristaux peuvent guérir quoi que ce soit. Son partenaire lui dit également que dans le passé, la douleur avait aussi régulièrement diminué pendant un certain temps sans raison apparente, en insistant sur le fait que les améliorations pouvaient être une simple coïncidence. Malgré ces arguments, Charlie reste convaincu·e que les cristaux étaient et sont efficaces pour guérir le mal de dos."
    ]
  },
  {
    id: 'vaccins', name: 'Sacha',
    belief: 'Certains vaccins peuvent contenir des micropuces ou autres micro-dispositifs technologiques.',
    claim: 'les vaccins contre la COVID-19 contiennent des puces électroniques qui permettent au gouvernement de surveiller la population',
    text: [
      "Sacha croit que les vaccins contre la COVID-19 contiennent des puces électroniques qui permettent au gouvernement de suivre la localisation des personnes ainsi que leurs données physiologiques, afin de surveiller la population de plus près. Sacha en est arrivé·e à croire cela après avoir visionné un documentaire conspirationniste sur YouTube, qui présentait un récit détaillé – mais trompeur – sur la manière dont les vaccins seraient utilisés à ces fins.",
      "Sacha est encore un·e adolescent·e et n'a donc pas encore développé les connaissances et les compétences nécessaires pour évaluer des preuves de manière critique, ce qui le·la rend particulièrement vulnérable aux arguments fallacieux.",
      "De plus, après avoir reçu le vaccin contre la COVID-19 il y a quelques mois (parce que les parents de Sacha avaient insisté), Sacha a remarqué une petite bosse dure au niveau de son bras, là où le vaccin avait été administré. Sacha interprète cela comme une preuve qu'une puce électronique a effectivement été implantée sous sa peau.",
      "Cependant, les parents de Sacha ont affirmé que cette bosse était une simple réaction qui avait laissé une marque. Ils lui ont également expliqué qu'il n'y avait aucune preuve crédible que les vaccins contre la COVID-19 contenaient des puces électroniques. Pourtant, Sacha reste convaincu·e que les vaccins contre la COVID-19 contiennent des puces électroniques qui aident le gouvernement à surveiller la population."
    ]
  },
  {
    id: 'ondes5g', name: 'Dominique',
    belief: 'Les ondes 5G peuvent causer des problèmes de santé.',
    claim: 'les ondes 5G provoquent des cancers du cerveau',
    text: [
      "Dominique croit que les ondes 5G provoquent des cancers du cerveau et que le gouvernement en est conscient mais ne fait rien pour empêcher les entreprises d'installer des antennes 5G. Une antenne 5G a récemment été installée près de la maison de Dominique, et depuis, Dominique souffre de maux de tête assez sévères. Dominique considère ces maux de tête comme une preuve que le rayonnement émis par l'antenne menace la santé.",
      "Dominique a commencé à chercher plus d'informations à ce sujet, passant beaucoup de temps sur des groupes Facebook à se renseigner sur les effets soi-disant cancérigènes de la 5G.",
      "Cependant, les collègues de Dominique ont expliqué qu'il n'existe aucune preuve scientifique que la 5G cause des problèmes de santé. Ils ont également souligné que ressentir des maux de tête près d'une antenne ne signifie pas nécessairement que les deux choses sont liées et que d'autres changements dans la vie de Dominique – comme ne pas boire assez d'eau, le stress ou la fatigue chronique – expliquent plus probablement les maux de tête.",
      "Dominique a eu une enfance compliquée, avec des parents qui ne l'ont pas toujours soutenu·e, si bien que Dominique a développé une certaine méfiance envers les autres, en particulier les figures d'autorité. Cette tendance a rendu Dominique plutôt méfiant·e et enclin·e à tirer des conclusions hâtives sur les menaces potentielles, rendant difficile d'envisager rationnellement d'autres explications. Dominique persiste donc à croire que la 5G provoque des cancers du cerveau et que le gouvernement autorise sciemment les entreprises à installer des antennes 5G tout en étant conscient des risques."
    ]
  }
];

const ITEMS = {
  choice1: (n, c) => `${n} n'avait pas d'autre choix que de croire que ${c}.`,
  choice2: (n, c) => `${n} avait le choix de croire ou de ne pas croire que ${c}.`,
  control1: (n) => `À quel point ${n} avait du contrôle sur le fait de croire cela ?`,
  control2: (n) => `Si ${n} l'avait voulu, ${n} aurait pu ne pas croire cela.`,
  blame: (n) => `À quel point blâmez-vous ${n} pour avoir adopté cette croyance ?`
};

const consent = {
  type: jsPsychSurveyHtmlForm,
  preamble: '<h2 style="text-align:center;">Formulaire de consentement informé</h2>',
  html: `
    <div style="text-align:justify; line-height:1.5;">
      <p>Chère participante, cher participant,</p>
      <p>Nous vous remercions de participer à cette étude qui durera approximativement <b>10 à 15 minutes</b>.
        Pour y prendre part, vous devez être âgé·e <b>d'au moins 18 ans</b> et avoir le <b>français comme langue maternelle ou habituelle</b>.</p>
      <p>Cette recherche est menée par Teodora Oprea et Thomas Lambay dans le cadre d'un mémoire en psychologie à l'Université catholique de Louvain,
        sous la supervision de Claire-Thaïs Fantin et Karl-Andrew Woltin. <b>Les données récoltées seront utilisées pour deux études distinctes</b>.
        Une partie du questionnaire portera sur des aspects interpersonnels tandis qu'une autre portera sur la perception d'autrui.</p>
      <p>Lors de cette étude, une moitié d'entre vous devra d'abord répondre à des questionnaires portant sur vos relations avec les autres
        (la partie portant sur des aspects interpersonnels), et ensuite lire plusieurs scénarios décrivant des personnes ayant certaines croyances
        et expliquant comment ces personnes en sont venues à les adopter (la partie portant sur la perception d'autrui). Après chaque scénario,
        nous vous poserons quelques questions concernant votre perception de l'histoire ainsi que votre réaction. L'autre moitié d'entre vous
        lira d'abord les scénarios et ensuite répondra aux questionnaires.</p>
      <p>Vous avez le droit de mettre fin à l'étude à tout moment sans devoir vous justifier. Pour cela, il suffit juste de fermer votre page internet.
        Nous garantissons la confidentialité ainsi que l'anonymat de vos réponses.</p>
      <p>Si vous avez la moindre question ou insatisfaction relative à votre participation, vous pouvez contacter la personne responsable
        de la recherche à l'adresse suivante : ${CONTACT_EMAIL}</p>
    </div>
    <div class="demo-q">
      <label><input type="checkbox" name="age_18" value="oui" required> Je déclare avoir au moins 18 ans.</label>
      <label><input type="checkbox" name="consent" value="oui" required> Je déclare avoir lu et compris le texte ci-dessus et je donne mon consentement
        libre et éclairé pour participer en tant que sujet à cette recherche.</label>
    </div>`,
  button_label: 'Je consens et je commence l\'étude',
  data: { task: 'consent' }
};

const demographics = {
  type: jsPsychSurveyHtmlForm,
  preamble: '<h3>Quelques informations vous concernant</h3>',
  html: `
    <div class="demo-q"><b>Quel âge avez-vous ?</b><br>
      <input type="number" name="age" min="1" max="120" required> ans</div>

    <div class="demo-q"><b>Comment vous identifiez-vous ?</b>
      <label><input type="radio" name="gender" value="femme" required> Femme</label>
      <label><input type="radio" name="gender" value="homme"> Homme</label>
      <label><input type="radio" name="gender" value="non-binaire"> Non-binaire</label>
      <label><input type="radio" name="gender" value="autre"> Autre</label>
      <label><input type="radio" name="gender" value="nspp"> Je préfère ne pas répondre</label></div>

    <div class="demo-q"><b>Quel est votre rapport à la langue française ?</b>
      <label><input type="radio" name="french" value="maternelle_ou_equivalent" required> Langue maternelle ou équivalent (je l'utilise au quotidien)</label>
      <label><input type="radio" name="french" value="autre"> Autre</label></div>

    <div class="demo-q"><b>Quel est le niveau d'études le plus élevé que vous avez terminé ?</b>
      <label><input type="radio" name="education" value="moins_secondaire" required> Moins que l'enseignement secondaire</label>
      <label><input type="radio" name="education" value="secondaire"> Enseignement secondaire</label>
      <label><input type="radio" name="education" value="professionnel_technique"> Enseignement professionnel ou technique</label>
      <label><input type="radio" name="education" value="bachelier"> Bachelier / licence (ou équivalent)</label>
      <label><input type="radio" name="education" value="master"> Master (ou équivalent)</label>
      <label><input type="radio" name="education" value="doctorat"> Doctorat (PhD ou équivalent)</label>
      <label><input type="radio" name="education" value="autre"> Autre</label>
      <label><input type="radio" name="education" value="nspp"> Je préfère ne pas répondre</label></div>`,
  button_label: 'Continuer',
  data: { task: 'demographics' },
  on_finish: function (data) {
    const r = data.response;
    const age = parseInt(r.age, 10);
    data.eligible = (age >= 18 && age <= 65 && r.french === 'maternelle_ou_equivalent');
    PVQ_VERSION = PVQ_VERSION_BY_GENDER[r.gender] || 'f';
    jsPsych.data.addProperties({ pvq_version: PVQ_VERSION });
  }
};

const ladderCells = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
const ladderLabels = { 1: 'Tout en bas de l\'échelle', 10: 'Tout en haut de l\'échelle' };

const socialLadder = {
  type: jsPsychSurveyHtmlForm,
  html: `
    <div style="text-align:justify; line-height:1.5;">
      <p>Imaginez que cette échelle représente la place qu'occupent les gens dans la société. En haut de l'échelle se trouvent
        les personnes qui ont le plus d'argent, le niveau d'études le plus élevé et les emplois les plus respectés. En bas se trouvent
        les personnes qui ont le moins d'argent, le niveau d'études le plus bas, les emplois les moins respectés, ou pas d'emploi.
        Plus vous êtes haut sur cette échelle, plus vous êtes proche des personnes tout en haut ; plus vous êtes bas, plus vous êtes
        proche des personnes tout en bas.</p>
    </div>
    <div style="text-align:center;"><img src="img/echelle.png" alt="Échelle" style="height:300px;"></div>
    <p style="text-align:center;"><b>Où vous situeriez-vous sur cette échelle, par rapport aux autres personnes de votre pays ?</b></p>
    <div class="ladder">${ladderCells.map((v, i) => `<label class="ladder-opt"><span class="ladder-cap">${ladderLabels[v] || ''}</span><span class="ladder-num">${v}</span><input type="radio" name="ladder" value="${v}"${i === 0 ? ' required' : ''}></label>`).join('')}</div>`,
  button_label: 'Continuer',
  data: { task: 'social_ladder' },
  on_finish: function (data) {
    data.ladder = parseInt(data.response.ladder, 10);
  }
};

const finalDemographics = {
  type: jsPsychSurveyHtmlForm,
  preamble: '<h3>Pour terminer, quelques informations vous concernant</h3>',
  html: `
    <div class="demo-q"><b>Quelle est votre nationalité ?</b><br>
      <input type="text" name="nationality" required></div>

    <div class="demo-q"><b>Sur le plan politique, où vous situez-vous ?</b><br>
      <label><input type="radio" name="politics" value="1" required> 1 – Très à gauche</label>
      <label><input type="radio" name="politics" value="2"> 2</label>
      <label><input type="radio" name="politics" value="3"> 3</label>
      <label><input type="radio" name="politics" value="4"> 4 – Au centre</label>
      <label><input type="radio" name="politics" value="5"> 5</label>
      <label><input type="radio" name="politics" value="6"> 6</label>
      <label><input type="radio" name="politics" value="7"> 7 – Très à droite</label></div>`,
  button_label: 'Continuer',
  data: { task: 'final_demographics' }
};

let beliefAgreement = {};

function isEligible(s) {
  return beliefAgreement[s.id] === 'non';
}

const beliefCheck = {
  type: jsPsychSurveyHtmlForm,
  preamble: '<h3>Votre opinion</h3><p>Êtes-vous d\'accord avec chacune des affirmations suivantes ?</p>',
  html: jsPsych.randomization.shuffle(SCENARIOS).map(s => `
    <div class="demo-q"><b>${s.belief}</b>
      <label><input type="radio" name="${s.id}" value="oui" required> Oui, je crois que c'est vrai</label>
      <label><input type="radio" name="${s.id}" value="non"> Non, je ne crois pas que ce soit vrai</label></div>`).join(''),
  button_label: 'Continuer',
  data: { task: 'belief_check' },
  on_finish: function (data) {
    SCENARIOS.forEach(s => {
      beliefAgreement[s.id] = data.response[s.id];
      data['belief_' + s.id] = data.response[s.id];
    });
    data.scenarios_eligible = JSON.stringify(SCENARIOS.filter(isEligible).map(s => s.id));
  }
};

function scenarioBlock(s) {
  const box = `<div class="scenario">${s.text.map(p => `<p>${p}</p>`).join('')}</div>`;
  const common = { scenario: s.id, protagonist: s.name, belief_agreement: null };

  const choice = {
    type: jsPsychSurveyLikert,
    preamble: box,
    questions: [
      { prompt: ITEMS.choice1(s.name, s.claim), name: 'choice_1', labels: LIKERT7_AGREE, required: true },
      { prompt: ITEMS.choice2(s.name, s.claim), name: 'choice_2', labels: LIKERT7_AGREE, required: true }
    ],
    button_label: 'Continuer',
    data: Object.assign({ task: 'choice' }, common)
  };
  const control = {
    type: jsPsychSurveyLikert,
    preamble: box,
    questions: [
      { prompt: ITEMS.control1(s.name), name: 'control_1', labels: LIKERT7_CONTROL, required: true },
      { prompt: ITEMS.control2(s.name), name: 'control_2', labels: LIKERT7_AGREE, required: true }
    ],
    button_label: 'Continuer',
    data: Object.assign({ task: 'control' }, common)
  };
  const blame = {
    type: jsPsychHtmlSliderResponse,
    stimulus: box + `<p><b>${ITEMS.blame(s.name)}</b></p>`,
    min: 0, max: 100, slider_start: 50, step: 1,
    require_movement: true,
    labels: ['0<br>Pas du tout', '50', '100<br>Très fortement'],
    button_label: 'Continuer',
    data: Object.assign({ task: 'blame' }, common)
  };

  return {
    timeline: [choice, control, blame],
    conditional_function: function () {
      if (!isEligible(s)) return false;
      const done = jsPsych.data.get().filter({ task: 'blame' }).count();
      return done < SCENARIOS_PER_PARTICIPANT;
    },
    on_timeline_finish: function () {
      jsPsych.data.get().filter({ scenario: s.id }).values().forEach(t => { t.belief_agreement = beliefAgreement[s.id]; });
    }
  };
}

const scenarioIntroTrial = {
  type: jsPsychHtmlButtonResponse,
  stimulus: `<h3>Scénarios</h3>
    <p>Vous allez maintenant lire des histoires décrivant des personnes qui ont une croyance, et expliquant comment elles en sont venues à l'adopter.
    Après chaque histoire, nous vous poserons quelques questions. Lisez attentivement chaque histoire : le texte reste affiché pendant que vous répondez.</p>`,
  choices: ['Continuer'],
  data: { task: 'scenario_intro' }
};
const scenarioIntro = {
  timeline: [scenarioIntroTrial],
  conditional_function: function () { return SCENARIOS.some(isEligible); }
};
const scenarioTimeline = jsPsych.randomization.shuffle(SCENARIOS).map(scenarioBlock);

const noScenarioTrial = {
  type: jsPsychHtmlButtonResponse,
  stimulus: '<p>Merci. Cette partie de l\'étude est terminée.</p>',
  choices: ['Continuer'],
  data: { task: 'no_scenario' }
};
const noScenario = {
  timeline: [noScenarioTrial],
  conditional_function: function () { return !SCENARIOS.some(isEligible); }
};

const scenarioPart = { timeline: [scenarioIntro, ...scenarioTimeline, noScenario] };

function likertScale(task, preamble, items, labels) {
  const getItems = typeof items === 'function' ? items : () => items;
  return {
    type: jsPsychSurveyLikert,
    preamble: preamble,
    questions: () => getItems().map(it => ({ prompt: it.prompt, name: it.name, labels: it.labels || labels, required: true })),
    randomize_question_order: true,
    button_label: 'Continuer',
    data: { task: task },
    on_finish: function (data) {
      getItems().forEach(it => { data[it.name] = data.response[it.name] + 1; });
    }
  };
}

function questionnairePart() {
  const dominanceScale = likertScale('dominance',
    '<h3>Questionnaire</h3><p>Indiquez dans quelle mesure vous êtes d\'accord avec chacune des affirmations suivantes.</p>',
    DOMINANCE_ITEMS, LIKERT7_AGREE);

  const pvqScale = likertScale('pvq',
    '<h3>Questionnaire</h3><p>Nous décrivons brièvement ci-dessous différentes personnes. Lisez chaque description et indiquez '
    + 'dans quelle mesure cette personne vous ressemble.</p>',
    pvqItems, LIKERT6_PVQ);

  const sopScale = likertScale('sop',
    '<h3>Questionnaire</h3><p>Indiquez dans quelle mesure vous êtes d\'accord avec chacune des affirmations suivantes.</p>'
    + '<p><b>Dans mes relations avec les autres…</b></p>',
    SOP_ITEMS, LIKERT7_AGREE);
  withAttentionCheck(sopScale, 'attention_1', LIKERT7_AGREE);

  const scales ={ dominance: dominanceScale, pvq: pvqScale, sop: sopScale };

  const questionnairesIntro = {
    type: jsPsychHtmlButtonResponse,
    stimulus: `<h3>Questionnaires</h3>
      <p>Vous allez maintenant répondre à des questionnaires portant sur vos relations avec les autres.
      Il n'y a pas de bonnes ou de mauvaises réponses : répondez de la manière qui vous correspond le mieux.</p>`,
    choices: ['Continuer'],
    data: { task: 'questionnaires_intro' }
  };

  return {
    timeline: [questionnairesIntro].concat(SCALES_ORDER.map(k => scales[k]))
  };
}

const construalScale = likertScale('construal',
  '<h3>Questionnaire</h3><p>Pensez à une ou des situations dans lesquelles vous avez (ou avez eu) du pouvoir sur d\'autres personnes. '
  + 'Veuillez compléter les phrases suivantes en indiquant dans quelle mesure les énoncés proposés reflètent le plus votre ressenti.</p>',
  CONSTRUAL_ITEMS, null);
withAttentionCheck(construalScale, 'attention_2', bipolar7('Opportunités', 'Responsabilités'));

const ORDERS = ['scenarios_first', 'questionnaires_first'];

const assignOrder = {
  type: jsPsychCallFunction,
  async: true,
  func: function (done) {
    const fallback = function () {
      STUDY_ORDER = jsPsych.randomization.sampleWithoutReplacement(ORDERS, 1)[0];
      jsPsych.data.addProperties({ study_order: STUDY_ORDER, study_order_source: 'random' });
      done();
    };
    if (!DATAPIPE_ID) { fallback(); return; }
    jsPsychPipe.getCondition(DATAPIPE_ID)
      .then(function (condition) {
        if (typeof condition !== 'number' || !ORDERS[condition]) { fallback(); return; }
        STUDY_ORDER = ORDERS[condition];
        jsPsych.data.addProperties({ study_order: STUDY_ORDER, study_order_source: 'datapipe' });
        done();
      })
      .catch(fallback);
  },
  data: { task: 'assign_order' }
};

const studyBody = {
  timeline: [
    { timeline: [questionnairePart()], conditional_function: () => STUDY_ORDER === 'questionnaires_first' },
    scenarioPart,
    { timeline: [questionnairePart()], conditional_function: () => STUDY_ORDER === 'scenarios_first' }
  ]
};

const debriefing = {
  type: jsPsychHtmlButtonResponse,
  stimulus: `
    <h2 style="text-align:center;">Débriefing</h2>
    <div style="text-align:justify; line-height:1.5;">
      <p><b>Merci beaucoup d'avoir participé à cette étude !</b></p>
      <p>Nous nous intéressons à la façon dont le pouvoir social – c'est-à-dire le contrôle sur des ressources et sur d'autres personnes – influence
        nos réactions face aux personnes qui ont de fausses croyances. <b>Plus précisément, nous voulons savoir si les personnes qui ont du pouvoir social
        ont tendance à blâmer davantage les autres pour leurs fausses croyances, parce qu'elles pensent que ces personnes ont plus de contrôle sur ce qu'elles croient.</b></p>
      <p>Avant de commencer l'étude, nous vous avons demandé si vous étiez d'accord avec plusieurs croyances et avons éliminé les scénarios décrivant
        des croyances que vous teniez pour vraies. Vous avez ensuite rempli des questionnaires mesurant le pouvoir social et lu des scénarios décrivant
        des personnes ayant une fausse croyance. Pour chacune, vous avez indiqué à quel point vous la blâmiez, et dans quelle mesure elle avait le choix
        et le contrôle sur cette croyance.</p>
      <p>Selon les participants, les questionnaires ont été présentés avant ou après les scénarios. Cet ordre a été attribué au hasard afin de vérifier
        que le fait de remplir les questionnaires en premier n'influence pas les jugements portés sur les scénarios, et inversement.</p>
      <p>Nous ne vous avons pas révélé le but de notre étude au préalable, car le connaître aurait pu influencer la manière dont vous auriez traité les scénarios.
        Pour la même raison, et contrairement à ce qui était indiqué au début, <b>les questionnaires et les scénarios font partie d'une seule et même étude</b> :
        nous les avons présentés comme deux études distinctes pour que vous ne fassiez pas de lien entre les deux, ce qui aurait pu influencer vos réponses.</p>
      <p>Vos réponses sont anonymes et seront analysées uniquement de façon agrégée. Aucun résultat individuel ne sera communiqué.
        <b>Si vous ne souhaitez pas que vos réponses soient utilisées, vous pouvez les retirer en cliquant sur le bouton
        « Je retire mes données » en bas de cette page.</b> Si vous êtes d'accord avec l'utilisation de vos réponses, veuillez cliquer
        sur le bouton « Terminer l'étude ».</p>
      <p><b>Merci de ne pas disséminer d'information à propos de cette expérience</b> car les résultats pourraient être différents si les participant·es
        connaissaient nos hypothèses. Merci pour votre compréhension.</p>
      ${DEBRIEFING_URL ? `<p>Vous pouvez télécharger le débriefing en cliquant sur le lien suivant :
        <a href="${DEBRIEFING_URL}" target="_blank" rel="noopener noreferrer">débriefing</a>.</p>` : ''}
      <p>Si vous avez des questions ou des commentaires, ou si vous souhaitez recevoir des informations complémentaires sur cette étude,
        n'hésitez pas à contacter la personne responsable de cette recherche à l'adresse e-mail suivante : ${CONTACT_EMAIL}</p>
    </div>`,
  choices: ['Terminer l\'étude', 'Je retire mes données'],
  data: { task: 'debriefing' }
};

let WITHDRAWN = false;

const withdrawConfirm = {
  timeline: [{
    type: jsPsychHtmlButtonResponse,
    stimulus: `<h3>Retrait de vos données</h3>
      <p>Voulez-vous vraiment retirer vos données ? Vos réponses ne seront pas utilisées dans les analyses.</p>`,
    choices: ['Oui, retirer mes données', 'Non, garder mes données'],
    data: { task: 'withdraw_confirm' },
    on_finish: function (data) { WITHDRAWN = (data.response === 0); }
  }],
  conditional_function: () => jsPsych.data.get().filter({ task: 'debriefing' }).values()[0].response === 1
};

const saveWithdrawal = {
  timeline: [{
    type: jsPsychPipe,
    action: 'save',
    experiment_id: DATAPIPE_ID,
    filename: `${SUBJECT_ID}_retrait.csv`,
    data_string: () => `subject_id,withdrawn\n${SUBJECT_ID},true\n`
  }],
  conditional_function: () => WITHDRAWN && !DEBUG && DATAPIPE_ID !== ''
};

const saveToDataPipe = {
  timeline: [{
    type: jsPsychPipe,
    action: 'save',
    experiment_id: DATAPIPE_ID,
    filename: `${SUBJECT_ID}.csv`,
    data_string: () => jsPsych.data.get().csv()
  }],
  conditional_function: () => !DEBUG && DATAPIPE_ID !== ''
};

const timeline = [
  consent,
  assignOrder,
  demographics,
  beliefCheck,
  studyBody,
  construalScale,
  finalDemographics,
  socialLadder,
  saveToDataPipe,
  debriefing,
  withdrawConfirm,
  saveWithdrawal
];

function saveData() {
  if (DEBUG) {
    jsPsych.data.addProperties({ withdrawn: WITHDRAWN });
    jsPsych.data.get().localSave('csv', 'donnees_' + SUBJECT_ID + '.csv');
  }
  jsPsych.getDisplayElement().innerHTML = WITHDRAWN
    ? '<p>Vos données ont été retirées. Merci pour votre participation, vous pouvez maintenant fermer cette page.</p>'
    : '<p>Merci pour votre participation ! Vous pouvez maintenant fermer cette page.</p>';
}

jsPsych.run(timeline);
