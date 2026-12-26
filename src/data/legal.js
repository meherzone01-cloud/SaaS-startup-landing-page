const UPDATED = "December 26, 2026";

const demoNotice =
  "This is a demonstration template for the Solenne demo storefront. It is not legal advice and should be reviewed by qualified counsel in each market before it is published or relied upon.";

export const legalDocs = {
  privacy: {
    eyebrow: "Legal",
    title: "Privacy Policy",
    updated: UPDATED,
    intro:
      "This Privacy Policy explains how Solenne (the \"Company\", \"we\", \"us\") handles information in this demonstration website and how a live deployment would approach personal information.",
    notice: demoNotice,
    sections: [
      {
        heading: "1. Scope and this demo",
        paragraphs: [
          "This website is a front-end demonstration of a direct selling company. In this first version, account details, cart contents, orders, messages, and portal activity are held only in the memory of your current browser tab. Nothing you type is sent to a server, stored in a database, or shared with a third party, and the data resets when the page is refreshed.",
          "A live deployment would replace the demo data layer with a hosted backend (for example, Supabase authentication and a Postgres database). This policy is written to describe that intended live model so the company can finalise it before launch."
        ]
      },
      {
        heading: "2. Information we would collect",
        paragraphs: [
          "In a live deployment we would aim to collect only the information needed to operate customer and distributor accounts and to fulfil product orders:"
        ],
        bullets: [
          "Account information: name, email address, password (stored only as a salted hash by the authentication provider), and preferred language.",
          "Profile and delivery details: phone number, shipping address, and country.",
          "Order information: products purchased, quantities, Product Volume (PV), order status, returns and support requests.",
          "Distributor information: distributor ID, sponsor relationship, team activity, verification status, commission ledger entries, and withdrawal requests.",
          "Communications: messages you send through the contact form or support channels.",
          "Technical information: basic logs such as browser type, device type, and pages requested, used to keep the service secure and reliable."
        ]
      },
      {
        heading: "3. Payment information",
        paragraphs: [
          "This demo does not collect card numbers, bank account numbers, or wallet credentials, and no payment gateway or payout provider is connected. A live deployment would use a payment processor so that full payment details never reach Solenne's servers."
        ]
      },
      {
        heading: "4. How information would be used",
        paragraphs: ["We would use personal information to operate the website and fulfil our commitments to customers and distributors, including:"],
        bullets: [
          "Creating and administering accounts and verifying distributor identity before withdrawals.",
          "Processing orders, arranging delivery, and handling returns and refunds.",
          "Calculating product sales volume and sample commissions strictly from eligible product sales.",
          "Responding to enquiries and providing customer and distributor support.",
          "Maintaining the security, integrity, and auditability of the platform.",
          "Meeting legal, tax, and accounting obligations that apply to a live business."
        ]
      },
      {
        heading: "5. Sharing information",
        paragraphs: [
          "We would not sell personal information. We would share it only with service providers that help us run the platform (hosting, authentication, email delivery, payments, and shipping), under written terms that limit their use of the data, and where required by law or to protect the rights and safety of customers, distributors, and the public.",
          "A distributor may see the name and order volume connected to customers who chose to order through that distributor's referral link, limited to what is needed to support those customers and to show the commission ledger."
        ]
      },
      {
        heading: "6. Cookies and similar technology",
        paragraphs: [
          "This demo does not set advertising or analytics cookies. A live deployment would use only the storage needed for sign-in sessions and essential site functions, and would add a cookie notice before enabling any optional analytics or marketing tools."
        ]
      },
      {
        heading: "7. Security and retention",
        paragraphs: [
          "We would use industry-standard safeguards such as encrypted connections, hashed passwords, role-based access controls, and database access rules that restrict each account to its own records. No system can be guaranteed completely secure. We would keep personal information only as long as needed for the purposes described above or as required by law."
        ]
      },
      {
        heading: "8. Your choices and rights",
        paragraphs: [
          "Depending on where you live, you may have rights to access, correct, delete, restrict, or obtain a copy of your personal information, and to object to certain processing. To make a request, contact us using the details below. We will respond within the timeframe required by applicable law and may need to verify your identity first.",
          "You can update your basic profile details in the customer or distributor portal. In the demo, changes apply only to the current browser tab."
        ]
      },
      {
        heading: "9. Children",
        paragraphs: ["This website is intended for adults. We do not knowingly collect personal information from children below the age required to consent to online services in their country."]
      },
      {
        heading: "10. Changes and contact",
        paragraphs: [
          "We may update this policy as the service develops. Material changes would be communicated before they take effect.",
          "Questions or requests can be sent to hello@solenne.example or by post to 128 Botanical Row, Portland, OR."
        ]
      }
    ]
  },
  terms: {
    eyebrow: "Legal",
    title: "Terms & Conditions",
    updated: UPDATED,
    intro:
      "These Terms & Conditions govern use of the Solenne demonstration website, including the storefront, customer portal, distributor workspace, and administrative tools.",
    notice: demoNotice,
    sections: [
      {
        heading: "1. Acceptance of these terms",
        paragraphs: [
          "By accessing or using this website you agree to these Terms. If you do not agree, please do not use the site. In these Terms, \"Solenne\", \"we\", \"us\", and \"our\" refer to the Solenne demonstration project."
        ]
      },
      {
        heading: "2. The website is a demonstration",
        paragraphs: [
          "Solenne is a first-version demonstration built with mock data. Products, prices, Product Volume values, orders, commissions, teams, verifications, and withdrawal requests are illustrative only. No real products are sold, shipped, or delivered through this demo; no payment is collected; no commissions or withdrawals are paid; and no income is earned or guaranteed.",
          "Any account you create, order you place, or message you send exists only in the memory of your current browser tab and resets when the page is refreshed."
        ]
      },
      {
        heading: "3. Accounts and acceptable use",
        paragraphs: ["You are responsible for the activity connected to your demo account and agree not to:"],
        bullets: [
          "Use the website in a way that breaks any applicable law or attempts to gain unauthorised access to another account, the admin console, or the platform's systems.",
          "Submit false, misleading, or unlawful content, or impersonate another person or organisation.",
          "Copy, scrape, or resell the website or its content except as permitted below.",
          "Make income claims, earnings guarantees, or medical claims about products when sharing the demo or any future Solenne content."
        ]
      },
      {
        heading: "4. Products, orders, and demo checkout",
        paragraphs: [
          "Product descriptions and prices on the site are sample content. Placing an order through the demo checkout records a mock order with a status of Processing, Shipped, Delivered, or Cancelled and does not create a contract to supply goods. A live storefront would set out delivery timelines, taxes, and shipping charges at checkout and would confirm orders by email."
        ]
      },
      {
        heading: "5. Distributor opportunity and compensation plan",
        paragraphs: [
          "The compensation plan shown on this site is an illustrative basic unilevel demonstration. Rates are configurable demo values and are not an approved official plan. Any live plan would be published with its full terms, qualifications, and an income disclosure statement.",
          "Commissions are calculated only from eligible product sales volume. Solenne does not pay commissions, bonuses, or rewards for joining, registering, enrolling a distributor, or recruiting. Nothing on this site is a promise or guarantee of income. Results depend on many factors, and most direct sellers earn modest amounts or none."
        ],
        bullets: [
          "Sample ledger figures are illustrative calculations on mock product volume.",
          "Starter kits are product bundles, not fees for the right to earn.",
          "Withdrawal requests in the demo do not move money and collect no bank or wallet details."
        ]
      },
      {
        heading: "6. Product information and health claims",
        paragraphs: [
          "Product content on this demo is sample marketing copy. It is not medical advice, and products are not intended to diagnose, treat, cure, or prevent any disease. A live business would ensure all product claims and labels comply with the rules of each market where products are sold."
        ]
      },
      {
        heading: "7. Intellectual property",
        paragraphs: [
          "The Solenne name, logo, text, graphics, and design are provided for demonstration purposes. You may share referral links in keeping with the distributor guidelines once a live program is launched, but you may not modify brand assets or use them in a misleading way. Third-party names and logos remain the property of their owners."
        ]
      },
      {
        heading: "8. Disclaimers and limitation of liability",
        paragraphs: [
          "The website is provided \"as is\" and \"as available\" without warranties of any kind, to the fullest extent permitted by law. We do not warrant that the site will be uninterrupted, error-free, or free of harmful components. To the fullest extent permitted by law, Solenne will not be liable for indirect, incidental, special, or consequential losses arising from use of this demonstration website.",
          "Nothing in these Terms limits rights that cannot lawfully be limited in your country of residence."
        ]
      },
      {
        heading: "9. Changes, termination, and contact",
        paragraphs: [
          "We may update these Terms as the project evolves; the date at the top shows the latest revision. We may also suspend or discontinue the demo at any time.",
          "Questions about these Terms can be sent to hello@solenne.example."
        ]
      }
    ]
  },
  refunds: {
    eyebrow: "Support",
    title: "Refund & Return Policy",
    updated: UPDATED,
    intro:
      "This policy describes how a live Solenne storefront would handle returns, refunds, and order cancellations. Because this website is a demonstration, no payments are collected and no returns are processed here.",
    notice: demoNotice,
    sections: [
      {
        heading: "1. Demo notice",
        paragraphs: [
          "All orders placed through the demo checkout are mock orders. No money changes hands, no products are shipped, and no refunds are issued. The sections below set out the intended customer-friendly policy for a live storefront so it can be reviewed and finalised before launch."
        ]
      },
      {
        heading: "2. 30-day happiness guarantee",
        paragraphs: [
          "A live storefront would offer a 30-day happiness guarantee from the delivery date. If a product is not right for you, you could request a return for a refund or exchange, provided the product is in a resaleable condition: unopened or lightly used, with its original packaging and any seals intact."
        ],
        bullets: [
          "Opened supplements and personal care items may not be returnable for hygiene reasons unless faulty, in which case our damaged-product process applies.",
          "Limited-edition and clearance items would be marked before purchase if they are not returnable.",
          "Proof of purchase, such as the order number, is required."
        ]
      },
      {
        heading: "3. Damaged, defective, or incorrect items",
        paragraphs: [
          "If an order arrives damaged, defective, or different from what was ordered, contact us within 7 days of delivery with your order number and a short description or photo. We would arrange a replacement or a full refund, including any delivery charge, at no cost to you."
        ]
      },
      {
        heading: "4. How to request a return",
        paragraphs: [
          "Contact hello@solenne.example with your order number and the items you would like to return. We would reply with instructions and a return address. Please do not send products without contacting us first. Return shipping for change-of-mind returns would be the customer's responsibility unless local law requires otherwise."
        ]
      },
      {
        heading: "5. Refund timing and method",
        paragraphs: [
          "Once a returned item is received and inspected, an approved refund would be issued to the original payment method within 10 business days. Your bank or card provider may take additional time to show the funds. Shipping charges would be refunded only where the item was faulty, damaged, incorrect, or the return is required by law."
        ]
      },
      {
        heading: "6. Order cancellations",
        paragraphs: [
          "A request to cancel can be made before an order is marked as Shipped. In the demo, no cancellation is needed because no payment is taken. In a live storefront, cancelled orders would be refunded in full."
        ]
      },
      {
        heading: "7. Starter kits and distributor purchases",
        paragraphs: [
          "Starter kits are product bundles, not fees for joining. If a live program's starter kit is eligible for return within the guarantee period, any commissions connected to the returned product volume would be reversed accordingly. Returns are never a reason to lose a personal customer account."
        ]
      },
      {
        heading: "8. Statutory rights",
        paragraphs: [
          "This policy is intended to sit alongside — and not replace — any consumer rights you have under the law of your country of residence, including rights to cancel or return goods and any applicable warranty rights."
        ]
      },
      {
        heading: "9. Contact",
        paragraphs: ["For any question about this policy, email hello@solenne.example or call +1 (503) 555-0182, Monday to Friday, 9:00 am – 5:00 pm PT."]
      }
    ]
  }
};
