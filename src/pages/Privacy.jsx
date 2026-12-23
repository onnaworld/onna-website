import { Link } from "react-router-dom";
import SiteChrome, { useChromeMetrics } from "../components/SiteChrome";
import { withEmailLinks } from "../components/EmailLink";

// Dense legal copy is full of &, curly quotes, and dashes — the Unica77
// trial font is missing glyphs for several of those (they render as a
// stray bullet), so this page intentionally uses the plain system font
// instead of the site's display font.
const FONT = "\"Helvetica Neue\", Helvetica, Arial, sans-serif";

const TABLE_1 = [
  ["To contact you and general Project administration (including travel booking).", "Legitimate Interests. We have a legitimate interest in being able to contact you, so that we can respond to communications from you; make arrangements with you; and for the general administration of the Project."],
  ["To process your application to appear on a Project.", "Legitimate Interests. We have a legitimate interest in assessing whether you meet our eligibility requirements to participate in one of our Projects."],
  ["To assess your suitability to participate in the Project.", "Legitimate Interests. We have a legitimate interest in assessing your suitability to participate in the Project, including whether your participation may result in any unwanted media attention for you, for us or for a brand client."],
  ["For Project development activities and research.", "Legitimate Interests. We have a legitimate interest in being able to research and develop Project ideas to facilitate pitching the Project to clients; and to otherwise prepare or produce the Project."],
  ["Producing the Project, recording and editing.", "Legitimate Interests. We have a legitimate interest in being able to produce the Projects we make.\n\nContract. We may also process this data for the purposes of performing a contract that we have between us and you."],
  ["To pay you any reimbursements or remuneration as applicable.", "Contract. Because the processing is necessary for the performance of a contract we have with you."],
  ["To promote, exhibit, distribute, exploit, publicise, advertise or otherwise commercialise the Project in any media formats worldwide.", "Legitimate Interests. We have a legitimate interest in being able to promote or commercialise the Project."],
  ["To fulfil our contractual or legal obligations to brand clients.", "Legitimate Interests. We have a legitimate interest in being able to meet our contractual or other legal obligations to our brand clients."],
  ["For business operational and administrative purposes.", "Legitimate Interests. We have a legitimate interest in being able to process Personal Data in order to ensure the continued operation of the company.\n\nLegal Obligation. The processing is necessary for us to comply with a legal obligation."],
  ["To comply with a legal obligation or respond to requests from governmental authorities.", "Legal Obligation. The processing is necessary for us to comply with a legal obligation."],
  ["Record Keeping", "Legal Obligation. The processing is necessary for us to comply with a Legal Obligation.\n\nLegitimate Interests. It is in the legitimate interests of the company to keep appropriate records."],
];

const TABLE_2 = [
  ["To assess your suitability to participate in the Project.", "Legitimate Interests. We have a legitimate interest in assessing your suitability to participate in the Project, including whether your participation may result in any unwanted media attention for you, for one clients; or whether you have any health conditions which may not make you suitable to participate a particular Project.\n\nAnd\n\nConsent."],
  ["To meet our health and safety and/or duty of care obligations to you and to others to create a safe production environment.", "Legal obligation. We have a legal obligation to comply with Health & Safety legislation to which we are subject.\n\nAnd\n\nEstablishing, exercising, or defending legal claims. In the case of health data, because it is necessary for the establishment, exercise or defence of legal claims.\n\nConsent. In the case of criminal background information, we rely on your consent."],
  ["For Project development activities and research.", "Legitimate Interests. We have a legitimate interest in being able to research and develop Project ideas to facilitate pitching the Project to potential clients; and to otherwise prepare or produce the Project.\n\nAnd\n\nConsent. In the case of special category data, we rely on your consent."],
  ["Producing the Project, recording and editing.", "Legitimate Interests. We have a legitimate interest in being able to produce the Projects we make. We may also process this data for the purposes of performing a contract that we have between us and you.\n\nAnd\n\nConsent. In the case of special category data, we rely on your consent."],
  ["Medical emergencies or medical incidents during production.", "Consent.\n\nOr if not viable, vital Interests. Because it is necessary in order to protect your vital interests."],
];

const SECTIONS = [
  {
    heading: "Introduction",
    body: [
      ["Who we are", `We are ONNA Film, TV & Radio Production Services L.L.C, registered at Iris Bay 2205, Business Bay, Dubai, United Arab Emirates (licence no. 1541190, TRN 105161036600003), for projects in the UAE, and ONNA Production LLC, registered in Brooklyn, New York, USA, for projects in the United States (collectively "ONNA" "we", "us" or "our"). We are a full service creative production company specializing in stills & motion production, casting, art buying, creative consultancy. For the purposes of this Privacy Notice ("the Privacy Notice") we are the Data Controller (this means we decide what happens to Personal Data in our control).`],
      ["Who this Privacy Notice is for and what it covers", `This Privacy Notice is for people who appear in our content ("contributors"), help produce our content, or otherwise work with us.\n\nThis Privacy Notice describes how we may collect, use, process, disclose or transfer information about you, or which identifies you or relates to you (your "Personal Data") in our role as Data Controller in connection with your contribution or participation in one or more of our projects (referred to in this notice as "Projects").`],
      ["Our commitment to you", `Your Personal Data is very important to us, we are committed to looking after it in line with applicable privacy and data protection laws. It is important that you read this notice, together with any other privacy information we may provide to you, so that you are aware of how and why we are using your Personal Data.\n\nWe may update this notice from time to time, so it is important that you review this notice regularly to check for updates.`],
    ],
  },
  {
    heading: "The types of Personal Data we collect about you",
    body: [
      [null, "The types of Personal Data we collect about you will vary depending on the nature of your contribution, but we will commonly collect the following Personal Data:"],
      [null, "Basic information about you: name, image, contact information (email address, home address, phone number), age, date of birth, gender, nationality/residency status, visa details, driver's license."],
      [null, "Information required for travel or logistics: availability, home address, travel preferences, accessibility requirements, passport details, travel-visa details, call sheets, emergency contact information."],
      [null, "Information collected as part of our consideration for you to feature in a Project: any questionnaires/forms you complete, audition tapes, photographs, availability, details of phone calls between us and you or other communications between us and you (emails and text messages), records of acceptance of terms and conditions."],
      [null, "Information about your career, background and suitability for Project: social media handles or aliases (e.g. Instagram, Snapchat, TikTok, Facebook, X, LinkedIn), social media posts or interactions, publicly available information about you (such as news reports, companies house data, information posted on the social media accounts of others), criminal background data (where permitted by applicable law), your work history, qualifications and experiences, information you choose to tell us about yourself as part of your contribution."],
      [null, "Project development information: research materials gathered about you (either from you, from publicly available sources, or provided by people who know you), notes, rushes, interviews, details of phone calls, correspondence between us and you (such as emails, text messages), this may include special categories of Personal Data."],
      [null, "Production information: details of your role on a Project, copies of release forms, rushes, video footage, audio clips, photos, information you disclose as part of our working together, including potentially special categories of data."],
      [null, "Payment details: bank account details, payments due to you."],
      ["Special Categories of Personal Data", "Where permitted by applicable laws, we may also collect and use “special categories” of your Personal Data, including:"],
      [null, "Information to comply with health and safety/duty of care obligations: health conditions, accessibility requirements, allergies or dietary requirements, reports prepared by healthcare professionals about your health, incident reports (including details of the incident or accident and what happened), risk assessments."],
      [null, "Any “special categories” of data you choose to discuss on camera as part of your contribution, if relevant: political opinions, religious or philosophical beliefs, sexual orientation, health data, ethnicity or ethnic background."],
      [null, "We may also collect sensitive data, such as information about your criminal background which we treat in the same way as special category data."],
    ],
  },
  {
    heading: "How we collect your Personal Data",
    body: [
      [null, "We collect your Personal Data from a variety of sources either directly from you or your activities in the course of your participation on the Project, or from third parties, subject to the requirements of applicable law."],
      ["From you", "We collect Personal Data from you when:"],
      [null, "We research your suitability to take part in a Project."],
      [null, "you complete any questionnaires or forms we ask you to fill in as part of your contribution or participation in the Project."],
      [null, "You communicate with us, e.g., when you send messages to members of the production team."],
      [null, "You are filmed by us as part of creating the Project or as part of Project development activities."],
      [null, "You choose to provide us with information about yourself."],
      ["From third parties", "We may also obtain your Personal Data from third parties such as:"],
      [null, "Information provided about you by people who know you (such as friends, family, colleagues etc.)."],
      [null, "Information from publicly available sources such as the internet or social media."],
      [null, "Our professional advisors such as our insurers, lawyers, auditors or other advisors."],
      [null, "Information provided by ONNA client brands."],
      [null, "Analytics cookies provided by third parties on our website."],
    ],
  },
  {
    heading: "Why we process your Personal Data and our lawful basis for our use of your Personal Data",
    body: [
      [null, "The tables below show our purposes and lawful basis for processing (1) your Personal Data and (2) your Special Category Data and Sensitive Personal Data respectively."],
      [null, `We will only use your Personal Data when permitted to do so in accordance with data protection laws, which means that we will only process your Personal Data where we have a lawful basis for doing so, unless we believe that identifying a lawful basis would be: (i) ‘incompatible’ with our artistic purposes, (ii) your Personal Data is being held with a view to publication, and (iii) there is a public interest in publication (the "Special Purposes Exemption"). We may process your Personal Data under the Special Purposes Exemption in connection with our Projects.`],
      [null, "For some processing activities we rely on our legitimate interests as our lawful basis for processing to the extent that the processing is necessary for the purposes of our (or a third party’s) legitimate interests and is not overridden by your interests or fundamental rights and freedoms. We rely on legitimate interests only where we do not have your consent and are not relying on any of the other lawful bases set out in this table."],
      [null, "Following the exploitation of our Projects, any information about you in them will have been manifestly made public by you and we may also continue to process it on that basis."],
    ],
    table1: true,
  },
  {
    heading: "How we share your Personal Data",
    body: [
      [null, "Your Personal Data will be accessed or used by ONNA personnel working on the Project on a need to know basis."],
      [null, "We may share your Personal Data as necessary with third parties, such as:"],
      [null, "Brand clients who have commissioned a relevant Project."],
      [null, "Service Providers engaged by us to act on our behalf to assist with producing the Project such as: taxis, travel operators, catering companies, healthcare professionals, social media background checking companies, criminal referencing agencies, IT services providers, editors, freelance crew members."],
      [null, "Co-production partners and client brands."],
      [null, "Insurance companies, in connection with obtaining appropriate cover, making or defending claims."],
      [null, "Professional advisors such as our insurers, banks, lawyers, consultants, auditors, financiers or other professional advisors. These advisors will generally be independently responsible for how they use your Personal Data in order to provide services to us and to comply with their own regulatory obligations."],
      [null, "Regulatory and/or Law Enforcement Agencies. Where required in order to comply with a legal obligation; when we believe in good faith that the law requires it; at the request of governmental authorities; conducting an investigation; to respond to an emergency; or otherwise to protect the rights, property, safety, or security of us or third parties. Such disclosures may be carried out without additional notice to you."],
      [null, "Business Transfers. Potential purchasers or investors and our and their advisors in relation to a business transaction, such as the financing and distribution of the production, a merger, change of control or sale of assets."],
    ],
  },
  {
    heading: "International Transfers",
    body: [
      [null, "We may transfer your Personal Data to a jurisdiction where data protection and privacy regulations do not offer the same level of protection as your home country (such as group companies in the EEA and Dubai, or third party suppliers or partners located outside the EEA/Dubai). In these cases we implement appropriate safeguards in line with applicable data protection law such as standard contractual clauses adopted by the competent EU/UK, or Dubai authorities, as relevant."],
    ],
  },
  {
    heading: "How long we store your Personal Data",
    body: [
      [null, "We will retain your Personal Data for as long as necessary to fulfil the purposes we collected it for, including for the purposes of satisfying any legal and accounting requirements. To determine the appropriate retention period for Personal Data, we consider factors, including the amount, nature, and sensitivity of the Personal Data, the potential risk of harm from unauthorised use/disclosure of your Personal Data, and the purposes for which we process your Personal Data. Where information is used for more than one purpose, we will retain it until the purpose with the latest period expires, or shorter, if processing is based on your consent and you withdraw your consent. We will follow the retention practices described above, unless we believe that it would be appropriate to rely on the Special Purposes Exemption."],
      [null, "Please note, we retain a record of those involved in the Project for our records and any Personal Data contained within the final version of the Project, and any related marketing, will be publicly available on a permanent basis."],
      [null, "For more information about our retention policies, please contact us using the contact details below."],
    ],
  },
  {
    heading: "Security",
    body: [
      [null, "We maintain reasonable technical and organizational security measures as prescribed by applicable law that are designed to protect your Personal Data from unauthorized access, use, misuse, modification, disclosure and destruction. Nevertheless, transmission via the internet and online digital storage are not completely secure and we cannot guarantee the security of your information collected online."],
    ],
  },
  {
    heading: "Your Rights",
    body: [
      [null, "You have a number of rights in respect of your Personal Data, including:"],
      [null, "The right to object to and or restrict our processing of your Personal Data"],
      [null, "The right to request access to the Personal Data that we hold about you;"],
      [null, "The right to request that we correct inaccurate Personal Data we hold about you;"],
      [null, "The right to request that we delete your Personal Data;"],
      [null, "The right to request that we provide your Personal Data to you in a portable format."],
      [null, "Please note however that most of these rights are not absolute and are limited to certain defined circumstances. Accordingly, we may not be able to fulfil some requests that we receive from you. Where we rely on ‘consent’ to process your Personal Data, you have the right to withdraw your consent at any time."],
      [null, "We will handle any request to exercise your rights in accordance with applicable law and any relevant legal exemptions. If you wish to exercise any of these rights please contact us at hello@onnaproduction.com."],
      [null, "You will not have to pay a fee to access your Personal Data (or to exercise any of the other rights) unless such request is clearly unfounded or excessive; in such circumstances we may charge a reasonable fee or refuse to comply with the request in such circumstances."],
      [null, "We may need to request specific information from you to help us confirm your identity and ensure your right to access the information (or to exercise any of your other rights). This is another appropriate security measure to ensure that Personal Data is not disclosed to any person who has no right to receive it."],
      [null, "If you have concerns about the way in which we have handled your personal data, you should contact us in the first instance. If you are still dissatisfied, you have the right to complain to your local supervisory authority, in the UK this is the Information Commissioner’s Office at https://ico.org.uk/, and in Dubai this is the UAE Data Office at"],
    ],
  },
  {
    heading: "Children’s Data",
    body: [
      [null, "If you are a parent or a guardian of a Contributor who is a child, then it is important that you share a copy of this Privacy Notice with them and explain its content and what it means to them. If you or your child has any questions about this Privacy Notice, please contact us using the information provided below."],
    ],
  },
  {
    heading: "Contact Us",
    body: [
      [null, "If you have any questions about this Privacy Notice or how and why we collect, process, store and transfer Personal Data, please contact us at hello@onnaproduction.com."],
    ],
  },
];

const cellStyle = { textAlign: "left", verticalAlign: "top", padding: "14px 20px 14px 0", borderBottom: "1px solid #eee", whiteSpace: "pre-line" };

function Table({ rows }) {
  return (
    <table style={{ width: "100%", borderCollapse: "collapse", margin: "24px 0", fontSize: 15 }}>
      <thead>
        <tr>
          <th style={{ ...cellStyle, fontWeight: 600, borderBottom: "2px solid #111" }}>Purpose</th>
          <th style={{ ...cellStyle, fontWeight: 600, borderBottom: "2px solid #111" }}>Lawful basis</th>
        </tr>
      </thead>
      <tbody>
        {rows.map((row, i) => (
          <tr key={i}>
            <td style={cellStyle}>{row[0]}</td>
            <td style={cellStyle}>{row[1]}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

function Privacy() {
  const { CONTENT_MARGIN, CONTENT_TOP, FOOTER_BAR } = useChromeMetrics();

  return (
    <div style={{ minHeight: "100vh", position: "relative", background: "#FAF9F6", fontFamily: FONT, color: "#111" }}>
      <SiteChrome barColor="#FAF9F6" />

      <div
        style={{
          maxWidth: 1200,
          paddingTop: CONTENT_TOP + 24,
          paddingBottom: FOOTER_BAR + 72,
          paddingLeft: CONTENT_MARGIN,
          paddingRight: CONTENT_MARGIN,
        }}
      >
        <Link to="/" className="info-label" style={{ display: "inline-block", marginBottom: 32, textDecoration: "none" }}>
          &larr; Back
        </Link>

        <h1 style={{ fontSize: "clamp(24px, 3vw, 36px)", margin: "0 0 32px" }}>Privacy Policy</h1>

        <div style={{ marginBottom: 48 }}>
          <div className="info-micro" style={{ marginBottom: 12 }}>Contents</div>
          <ol className="info-body" style={{ paddingLeft: 20, lineHeight: 1.9, color: "#333" }}>
            {SECTIONS.map((s) => (
              <li key={s.heading}>{s.heading}</li>
            ))}
          </ol>
        </div>

        {SECTIONS.map((section) => (
          <section key={section.heading} style={{ marginBottom: 44 }}>
            <h2 className="info-heading" style={{ margin: "0 0 16px" }}>{section.heading}</h2>
            {section.body.map(([sub, text], i) => (
              <div key={i} style={{ marginBottom: 14 }}>
                {sub && <h3 className="info-body" style={{ fontWeight: 600, margin: "0 0 6px" }}>{sub}</h3>}
                <p className="info-body" style={{ lineHeight: 1.7, margin: 0, whiteSpace: "pre-line" }}>{withEmailLinks(text, { subject: "Privacy Request", className: "home-link" })}</p>
              </div>
            ))}
            {section.table1 && (
              <>
                <h3 className="info-body" style={{ fontWeight: 600, margin: "28px 0 4px" }}>Table 1: Personal Data Processing</h3>
                <Table rows={TABLE_1} />
                <h3 className="info-body" style={{ fontWeight: 600, margin: "28px 0 4px" }}>Table 2: Special Category Data and Sensitive Personal Data Processing</h3>
                <Table rows={TABLE_2} />
              </>
            )}
          </section>
        ))}
      </div>
    </div>
  );
}

export default Privacy;
