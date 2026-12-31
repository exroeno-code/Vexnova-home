/* Extracted from the user-provided legal HTML; tags and attributes are rendered through an allowlist. */
export type LegalContentNode = string | { tag: string; attrs: Record<string, string>; children: LegalContentNode[] };

export const legalContent = {
  "privacy": [
    "\n",
    {
      "tag": "p",
      "attrs": {
        "class": "lead"
      },
      "children": [
        "This Privacy Policy explains how VEXNOVA LABS, operated by Enosh Yeswa in Kenya (\"VEXNOVA\", \"we\", \"us\" or \"our\"), handles personal information when you visit ",
        {
          "tag": "strong",
          "attrs": {},
          "children": [
            "vexnovalabs.vercel.app"
          ]
        },
        ", contact us, use the website account page, or enquire about our services."
      ]
    },
    "\n",
    {
      "tag": "div",
      "attrs": {
        "class": "callout"
      },
      "children": [
        {
          "tag": "strong",
          "attrs": {},
          "children": [
            "Important:"
          ]
        },
        " This document is based on the features and practices described in the current VEXNOVA LABS website materials. It is not a legal opinion or a certification of compliance. Confirm the live production configuration, retention practices, provider contracts and any applicable ODPC registration obligations before treating it as final."
      ]
    },
    "\n",
    {
      "tag": "section",
      "attrs": {
        "class": "section",
        "id": "p-controller"
      },
      "children": [
        {
          "tag": "h2",
          "attrs": {},
          "children": [
            "1. Who is responsible for your information?"
          ]
        },
        {
          "tag": "p",
          "attrs": {},
          "children": [
            "VEXNOVA LABS is the business name used by Enosh Yeswa to provide technology-related services. For personal information collected through this website and our direct business enquiries, Enosh Yeswa is responsible for deciding why and how that information is used, subject to applicable Kenyan data-protection law."
          ]
        },
        {
          "tag": "p",
          "attrs": {},
          "children": [
            "For a particular client project, VEXNOVA LABS may process information on the client's instructions. The parties' written project agreement should identify their respective data-protection roles and responsibilities where the project involves personal data."
          ]
        }
      ]
    },
    "\n",
    {
      "tag": "section",
      "attrs": {
        "class": "section",
        "id": "p-information"
      },
      "children": [
        {
          "tag": "h2",
          "attrs": {},
          "children": [
            "2. Information we receive"
          ]
        },
        {
          "tag": "p",
          "attrs": {},
          "children": [
            "We receive information you choose to provide or that is needed to operate the website and deliver a requested service. This may include:"
          ]
        },
        {
          "tag": "ul",
          "attrs": {},
          "children": [
            {
              "tag": "li",
              "attrs": {},
              "children": [
                {
                  "tag": "strong",
                  "attrs": {},
                  "children": [
                    "Enquiries:"
                  ]
                },
                " your name, email address, phone number, organization, selected service, message and project details when you contact us through WhatsApp, email or another enquiry channel."
              ]
            },
            {
              "tag": "li",
              "attrs": {},
              "children": [
                {
                  "tag": "strong",
                  "attrs": {},
                  "children": [
                    "Client work:"
                  ]
                },
                " project instructions, documents, code, files, datasets, contact details and billing or transaction information you provide or that is necessary to perform an agreed engagement."
              ]
            },
            {
              "tag": "li",
              "attrs": {},
              "children": [
                {
                  "tag": "strong",
                  "attrs": {},
                  "children": [
                    "Account page:"
                  ]
                },
                " if you sign in, Supabase Authentication processes the email address and sign-in information needed for Google sign-in or a passwordless email sign-in link. Google may process the authentication request under its own terms. A signed-in visitor may save a display name to their VEXNOVA profile. The website account flow does not ask you to create a password for this account."
              ]
            },
            {
              "tag": "li",
              "attrs": {},
              "children": [
                {
                  "tag": "strong",
                  "attrs": {},
                  "children": [
                    "Technical information:"
                  ]
                },
                " hosting and network systems may process connection details such as IP address, browser or device information, requested page, timestamps and security events to deliver and protect the website."
              ]
            },
            {
              "tag": "li",
              "attrs": {},
              "children": [
                {
                  "tag": "strong",
                  "attrs": {},
                  "children": [
                    "Diagnostic information:"
                  ]
                },
                " if an application error is submitted through an editor or preview environment, that environment may receive the error message, available stack trace and page path for debugging."
              ]
            }
          ]
        },
        {
          "tag": "p",
          "attrs": {},
          "children": [
            "Please provide only information relevant to your enquiry or project. Do not send sensitive personal information through a general enquiry channel unless we have explained why it is needed and how it will be handled."
          ]
        }
      ]
    },
    "\n",
    {
      "tag": "section",
      "attrs": {
        "class": "section",
        "id": "p-purposes"
      },
      "children": [
        {
          "tag": "h2",
          "attrs": {},
          "children": [
            "3. How and why we use information"
          ]
        },
        {
          "tag": "p",
          "attrs": {},
          "children": [
            "We use personal information for purposes connected to our services and website operation, including to:"
          ]
        },
        {
          "tag": "ul",
          "attrs": {},
          "children": [
            {
              "tag": "li",
              "attrs": {},
              "children": [
                "respond to enquiries and communicate with prospective or existing clients;"
              ]
            },
            {
              "tag": "li",
              "attrs": {},
              "children": [
                "prepare quotations, proposals and project plans;"
              ]
            },
            {
              "tag": "li",
              "attrs": {},
              "children": [
                "provide, maintain, secure and support services you request or agree to;"
              ]
            },
            {
              "tag": "li",
              "attrs": {},
              "children": [
                "operate optional account and profile features;"
              ]
            },
            {
              "tag": "li",
              "attrs": {},
              "children": [
                "keep appropriate business, payment, tax and accounting records;"
              ]
            },
            {
              "tag": "li",
              "attrs": {},
              "children": [
                "diagnose technical problems, prevent abuse and protect our systems; and"
              ]
            },
            {
              "tag": "li",
              "attrs": {},
              "children": [
                "comply with legal obligations or establish, exercise or defend legal claims."
              ]
            }
          ]
        },
        {
          "tag": "p",
          "attrs": {},
          "children": [
            "We do not sell personal information to data brokers or sell it for third-party advertising. The current website application source does not include analytics or advertising integrations. Hosting or external service settings may still create technical logs or cookies."
          ]
        }
      ]
    },
    "\n",
    {
      "tag": "section",
      "attrs": {
        "class": "section",
        "id": "p-lawful-basis"
      },
      "children": [
        {
          "tag": "h2",
          "attrs": {},
          "children": [
            "4. Legal grounds for processing"
          ]
        },
        {
          "tag": "p",
          "attrs": {},
          "children": [
            "Where required by applicable law, we rely on an appropriate legal ground for each processing activity. Depending on the circumstances, this may include taking steps at your request before entering a contract, performing a contract, meeting a legal obligation, pursuing a legitimate interest that does not override your rights, or your consent. Where we rely on consent, you may withdraw it, subject to the law and the effect on processing already carried out."
          ]
        }
      ]
    },
    "\n",
    {
      "tag": "section",
      "attrs": {
        "class": "section",
        "id": "p-sharing"
      },
      "children": [
        {
          "tag": "h2",
          "attrs": {},
          "children": [
            "5. Service providers and disclosures"
          ]
        },
        {
          "tag": "p",
          "attrs": {},
          "children": [
            "We may use service providers to operate the website, communicate with you, authenticate accounts, store project information or complete a client engagement. Based on current website materials, these may include:"
          ]
        },
        {
          "tag": "ul",
          "attrs": {},
          "children": [
            {
              "tag": "li",
              "attrs": {},
              "children": [
                {
                  "tag": "strong",
                  "attrs": {},
                  "children": [
                    "Supabase:"
                  ]
                },
                " authentication and account/profile or project-data services where configured."
              ]
            },
            {
              "tag": "li",
              "attrs": {},
              "children": [
                {
                  "tag": "strong",
                  "attrs": {},
                  "children": [
                    "Google:"
                  ]
                },
                " Google sign-in where selected, email correspondence, and Google Drive where used for project files."
              ]
            },
            {
              "tag": "li",
              "attrs": {},
              "children": [
                {
                  "tag": "strong",
                  "attrs": {},
                  "children": [
                    "WhatsApp:"
                  ]
                },
                " messages you choose to send through WhatsApp."
              ]
            },
            {
              "tag": "li",
              "attrs": {},
              "children": [
                {
                  "tag": "strong",
                  "attrs": {},
                  "children": [
                    "Website hosting and network providers:"
                  ]
                },
                " technical delivery, reliability and security logging."
              ]
            },
            {
              "tag": "li",
              "attrs": {},
              "children": [
                {
                  "tag": "strong",
                  "attrs": {},
                  "children": [
                    "Payment providers:"
                  ]
                },
                " a bank, M-Pesa provider or other payment service identified for a particular project may process information needed to complete that payment."
              ]
            }
          ]
        },
        {
          "tag": "p",
          "attrs": {},
          "children": [
            "These providers process information under their own terms and, where applicable, arrangements with us. We may also disclose information where required by law or reasonably necessary to establish, exercise or defend a legal claim. We do not give third parties unrestricted access to client information."
          ]
        }
      ]
    },
    "\n",
    {
      "tag": "section",
      "attrs": {
        "class": "section",
        "id": "p-transfers"
      },
      "children": [
        {
          "tag": "h2",
          "attrs": {},
          "children": [
            "6. Storage and transfers outside Kenya"
          ]
        },
        {
          "tag": "p",
          "attrs": {},
          "children": [
            "Some providers we use may store or process information in countries outside Kenya. The actual location depends on the provider, service and relevant account or project configuration. Where personal information is transferred outside Kenya, we will take the steps required by the Data Protection Act, 2019 and applicable regulations. Depending on the circumstances, this may include appropriate safeguards, another permitted statutory basis, or consent where legally required."
          ]
        },
        {
          "tag": "p",
          "attrs": {},
          "children": [
            "Provider information is available from ",
            {
              "tag": "a",
              "attrs": {
                "href": "https://supabase.com/legal/customer-resources/data-processing-addendum",
                "target": "_blank",
                "rel": "noopener noreferrer"
              },
              "children": [
                "Supabase"
              ]
            },
            ", ",
            {
              "tag": "a",
              "attrs": {
                "href": "https://policies.google.com/privacy",
                "target": "_blank",
                "rel": "noopener noreferrer"
              },
              "children": [
                "Google"
              ]
            },
            " and ",
            {
              "tag": "a",
              "attrs": {
                "href": "https://www.whatsapp.com/legal/privacy-policy",
                "target": "_blank",
                "rel": "noopener noreferrer"
              },
              "children": [
                "WhatsApp"
              ]
            },
            "."
          ]
        }
      ]
    },
    "\n",
    {
      "tag": "section",
      "attrs": {
        "class": "section",
        "id": "p-retention"
      },
      "children": [
        {
          "tag": "h2",
          "attrs": {},
          "children": [
            "7. Retention and security"
          ]
        },
        {
          "tag": "p",
          "attrs": {},
          "children": [
            "We keep personal information only for as long as reasonably necessary for its collection purpose, including completing a project, providing agreed support, maintaining appropriate business records, resolving disputes and meeting legal obligations. The period depends on the type of information and circumstances. When information is no longer required, we will take reasonable steps to delete it or dispose of it securely, subject to lawful retention requirements and technical backup cycles."
          ]
        },
        {
          "tag": "p",
          "attrs": {},
          "children": [
            "We use reasonable technical and organizational measures intended to protect information against unauthorized access, loss, misuse or alteration. No website, transmission method or storage system can be guaranteed completely secure. Access to client records should be limited to the operator and any specifically authorized person who needs access for assigned work."
          ]
        }
      ]
    },
    "\n",
    {
      "tag": "section",
      "attrs": {
        "class": "section",
        "id": "p-rights"
      },
      "children": [
        {
          "tag": "h2",
          "attrs": {},
          "children": [
            "8. Your privacy rights"
          ]
        },
        {
          "tag": "p",
          "attrs": {},
          "children": [
            "Under Kenya's Data Protection Act, 2019, and subject to applicable conditions and exceptions, you may have the right to be informed about the use of your information, access it, object to processing, request correction of false or misleading information, request deletion of false or misleading information, and request data portability. You may also withdraw consent where consent is the basis for processing."
          ]
        },
        {
          "tag": "p",
          "attrs": {},
          "children": [
            "To make a request, contact us using the details below. Describe the information and the action you are requesting. We may need to verify your identity before responding. We will handle requests within the time and manner required by applicable law."
          ]
        },
        {
          "tag": "p",
          "attrs": {},
          "children": [
            "You may lodge a complaint with the ",
            {
              "tag": "a",
              "attrs": {
                "href": "https://www.odpc.go.ke/",
                "target": "_blank",
                "rel": "noopener noreferrer"
              },
              "children": [
                "Office of the Data Protection Commissioner (ODPC)"
              ]
            },
            ". See its ",
            {
              "tag": "a",
              "attrs": {
                "href": "https://odpc.go.ke/rights-of-a-data-subject/index.html",
                "target": "_blank",
                "rel": "noopener noreferrer"
              },
              "children": [
                "guidance on data-subject rights"
              ]
            },
            "."
          ]
        }
      ]
    },
    "\n",
    {
      "tag": "section",
      "attrs": {
        "class": "section",
        "id": "p-cookies"
      },
      "children": [
        {
          "tag": "h2",
          "attrs": {},
          "children": [
            "9. Cookies and similar technologies"
          ]
        },
        {
          "tag": "p",
          "attrs": {},
          "children": [
            "The website application source reviewed does not include analytics or advertising integrations. Hosting, authentication or runtime settings may use essential cookies or similar technical storage to deliver the site, maintain a sign-in session, protect the service or remember necessary preferences. Exact cookies may depend on the live deployment and services you choose. We do not describe optional analytics or advertising cookies as active unless those tools are actually added."
          ]
        },
        {
          "tag": "p",
          "attrs": {},
          "children": [
            "You can manage cookies through your browser settings. Blocking essential cookies or storage may affect sign-in or other website functions."
          ]
        }
      ]
    },
    "\n",
    {
      "tag": "section",
      "attrs": {
        "class": "section",
        "id": "p-children"
      },
      "children": [
        {
          "tag": "h2",
          "attrs": {},
          "children": [
            "10. Children's information"
          ]
        },
        {
          "tag": "p",
          "attrs": {},
          "children": [
            "The website is intended for people making legitimate enquiries about technology services and is not designed as a child-directed service. If you are under 18, ask a parent or guardian, or an authorized representative of your school or organization, to contact us where appropriate. If you believe a child has provided personal information in a way that should not have occurred, contact us so we can assess the request and take appropriate action under applicable law."
          ]
        }
      ]
    },
    "\n",
    {
      "tag": "section",
      "attrs": {
        "class": "section",
        "id": "p-changes"
      },
      "children": [
        {
          "tag": "h2",
          "attrs": {},
          "children": [
            "11. Changes and contact"
          ]
        },
        {
          "tag": "p",
          "attrs": {},
          "children": [
            "We may update this Policy when our website, services or information-handling practices change. The updated version will be published with a revised date. For privacy questions or requests, contact:"
          ]
        },
        {
          "tag": "div",
          "attrs": {
            "class": "contact-card"
          },
          "children": [
            {
              "tag": "div",
              "attrs": {},
              "children": [
                {
                  "tag": "div",
                  "attrs": {
                    "class": "contact-label"
                  },
                  "children": [
                    "Business operator"
                  ]
                },
                {
                  "tag": "div",
                  "attrs": {
                    "class": "contact-val"
                  },
                  "children": [
                    "Enosh Yeswa · VEXNOVA LABS"
                  ]
                }
              ]
            },
            {
              "tag": "div",
              "attrs": {},
              "children": [
                {
                  "tag": "div",
                  "attrs": {
                    "class": "contact-label"
                  },
                  "children": [
                    "Email"
                  ]
                },
                {
                  "tag": "a",
                  "attrs": {
                    "class": "contact-val",
                    "href": "mailto:vexnovaservice@gmail.com"
                  },
                  "children": [
                    "vexnovaservice@gmail.com"
                  ]
                }
              ]
            },
            {
              "tag": "div",
              "attrs": {},
              "children": [
                {
                  "tag": "div",
                  "attrs": {
                    "class": "contact-label"
                  },
                  "children": [
                    "Telephone / WhatsApp"
                  ]
                },
                {
                  "tag": "a",
                  "attrs": {
                    "class": "contact-val",
                    "href": "https://wa.me/254798303978"
                  },
                  "children": [
                    "+254 798 303 978"
                  ]
                }
              ]
            },
            {
              "tag": "div",
              "attrs": {},
              "children": [
                {
                  "tag": "div",
                  "attrs": {
                    "class": "contact-label"
                  },
                  "children": [
                    "Location"
                  ]
                },
                {
                  "tag": "div",
                  "attrs": {
                    "class": "contact-val"
                  },
                  "children": [
                    "Kakamega, Kenya"
                  ]
                }
              ]
            }
          ]
        }
      ]
    },
    "\n"
  ],
  "terms": [
    "\n",
    {
      "tag": "p",
      "attrs": {
        "class": "lead"
      },
      "children": [
        "These Terms of Service govern your access to and use of ",
        {
          "tag": "strong",
          "attrs": {},
          "children": [
            "vexnovalabs.vercel.app"
          ]
        },
        " and its general information and enquiry features. The website is operated by Enosh Yeswa under the business name VEXNOVA LABS. A specific paid service or project is governed by the written quotation, proposal or agreement accepted for that work, together with mandatory rights under applicable law."
      ]
    },
    "\n",
    {
      "tag": "div",
      "attrs": {
        "class": "callout"
      },
      "children": [
        {
          "tag": "strong",
          "attrs": {},
          "children": [
            "Scope:"
          ]
        },
        " These are website terms, not a substitute for a project-specific services agreement, statement of work, data-processing agreement, service-level agreement or consumer disclosure where one is required."
      ]
    },
    "\n",
    {
      "tag": "section",
      "attrs": {
        "class": "section",
        "id": "t-acceptance"
      },
      "children": [
        {
          "tag": "h2",
          "attrs": {},
          "children": [
            "1. Acceptance and permitted use"
          ]
        },
        {
          "tag": "p",
          "attrs": {},
          "children": [
            "By accessing or using this website, you agree to these Terms to the extent permitted by applicable law. You may use the website for lawful purposes and must not:"
          ]
        },
        {
          "tag": "ul",
          "attrs": {},
          "children": [
            {
              "tag": "li",
              "attrs": {},
              "children": [
                "attempt unauthorized access to the website, accounts, hosting systems or connected services;"
              ]
            },
            {
              "tag": "li",
              "attrs": {},
              "children": [
                "probe, scan, disrupt, overload or bypass security or availability controls without written authorization;"
              ]
            },
            {
              "tag": "li",
              "attrs": {},
              "children": [
                "upload or send malicious code, unlawful material, deceptive content or information you are not entitled to share;"
              ]
            },
            {
              "tag": "li",
              "attrs": {},
              "children": [
                "scrape, copy, republish or commercially exploit website materials in a way that infringes intellectual-property rights or applicable law; or"
              ]
            },
            {
              "tag": "li",
              "attrs": {},
              "children": [
                "misrepresent your identity, authority or relationship with another person or organization."
              ]
            }
          ]
        }
      ]
    },
    "\n",
    {
      "tag": "section",
      "attrs": {
        "class": "section",
        "id": "t-information"
      },
      "children": [
        {
          "tag": "h2",
          "attrs": {},
          "children": [
            "2. Website information and service availability"
          ]
        },
        {
          "tag": "p",
          "attrs": {},
          "children": [
            "Website content describes VEXNOVA LABS, its areas of work and possible services for general information. A listing, demonstration, concept or description does not by itself mean a service or product is currently available, that we have accepted an order, or that a particular result or delivery date is guaranteed. Availability, scope and timing are confirmed through direct discussion and written project documentation."
          ]
        },
        {
          "tag": "p",
          "attrs": {},
          "children": [
            "Services may be provided in Kenya and, where agreed, elsewhere. On-site work outside Kakamega may be arranged by appointment depending on location. Any travel, equipment-delivery or other additional charge must be disclosed and approved before it is incurred."
          ]
        }
      ]
    },
    "\n",
    {
      "tag": "section",
      "attrs": {
        "class": "section",
        "id": "t-projects"
      },
      "children": [
        {
          "tag": "h2",
          "attrs": {},
          "children": [
            "3. Enquiries, quotations and project agreements"
          ]
        },
        {
          "tag": "p",
          "attrs": {},
          "children": [
            "Submitting an enquiry, using a contact link or creating an optional website account does not by itself create a client relationship or require either party to proceed with a project. Work begins only after the parties confirm the engagement in writing."
          ]
        },
        {
          "tag": "p",
          "attrs": {},
          "children": [
            "The accepted quotation, proposal or agreement should identify the scope, deliverables, fees and currency, payment schedule, milestones, responsibilities, expected timing, acceptance criteria and applicable cancellation, correction, warranty, support, travel or equipment-delivery terms. Changes to scope, fees or timing should be agreed in writing before additional work begins."
          ]
        },
        {
          "tag": "p",
          "attrs": {},
          "children": [
            "If a project involves personal information, the parties should also agree in writing on data-protection roles, permitted processing, security, confidentiality, retention, incident handling and return or deletion of that information, as appropriate."
          ]
        },
        {
          "tag": "p",
          "attrs": {},
          "children": [
            "Nothing in these Terms excludes or restricts a consumer right, remedy or liability that cannot lawfully be excluded or restricted."
          ]
        }
      ]
    },
    "\n",
    {
      "tag": "section",
      "attrs": {
        "class": "section",
        "id": "t-account"
      },
      "children": [
        {
          "tag": "h2",
          "attrs": {},
          "children": [
            "4. Optional account and external services"
          ]
        },
        {
          "tag": "p",
          "attrs": {},
          "children": [
            "The website account page may allow Google sign-in or a passwordless email sign-in link through Supabase Authentication. A signed-in visitor may save a display name to their VEXNOVA profile. The account feature is for website access and profile functionality; it does not create a project agreement, submit an order or process a project payment."
          ]
        },
        {
          "tag": "p",
          "attrs": {},
          "children": [
            "When you use WhatsApp, Google, Supabase or another external service, that service is also governed by its own terms, privacy notices and availability. We do not control third-party platforms and are not responsible for their independent acts or systems. This does not remove any responsibility that applicable law places on us."
          ]
        }
      ]
    },
    "\n",
    {
      "tag": "section",
      "attrs": {
        "class": "section",
        "id": "t-ip"
      },
      "children": [
        {
          "tag": "h2",
          "attrs": {},
          "children": [
            "5. Intellectual property and client materials"
          ]
        },
        {
          "tag": "p",
          "attrs": {},
          "children": [
            "Unless a page or project agreement says otherwise, VEXNOVA LABS' original website text, branding, graphics, layouts and other original materials are owned by or licensed to VEXNOVA LABS and protected by applicable intellectual-property laws. You may view and use the website for its intended informational purpose. Obtain permission before reproducing or commercially using protected materials."
          ]
        },
        {
          "tag": "p",
          "attrs": {},
          "children": [
            "Third-party names, marks, libraries, open-source software and other third-party materials remain the property of their respective owners and are subject to their own licences or terms."
          ]
        },
        {
          "tag": "p",
          "attrs": {},
          "children": [
            "You retain rights in materials you provide to us. You authorize us to use those materials only as reasonably necessary to assess an enquiry and perform work you request or agree to. Ownership, licensing, source-code delivery, reusable tools and other intellectual-property arrangements for commissioned work must be stated in the applicable written project agreement. Do not assume that all project materials automatically transfer or remain with either party unless the agreement says so."
          ]
        }
      ]
    },
    "\n",
    {
      "tag": "section",
      "attrs": {
        "class": "section",
        "id": "t-ai"
      },
      "children": [
        {
          "tag": "h2",
          "attrs": {},
          "children": [
            "6. AI, automation and research outputs"
          ]
        },
        {
          "tag": "p",
          "attrs": {},
          "children": [
            "Some services, prototypes or demonstrations may use AI models, automated workflows or probabilistic systems. Their outputs can be incomplete, inaccurate, outdated or unsuitable for a particular purpose. Unless a written agreement expressly provides otherwise, have a qualified person review outputs before relying on them for consequential legal, financial, medical, security, employment or operational decisions."
          ]
        },
        {
          "tag": "p",
          "attrs": {},
          "children": [
            "Do not submit information to an AI-enabled service unless you are authorized to share it and have considered whether it contains confidential, personal or otherwise sensitive information. Project-specific rules for data use, model providers and human review should be agreed in writing where relevant."
          ]
        }
      ]
    },
    "\n",
    {
      "tag": "section",
      "attrs": {
        "class": "section",
        "id": "t-disclaimers"
      },
      "children": [
        {
          "tag": "h2",
          "attrs": {},
          "children": [
            "7. Website availability and disclaimers"
          ]
        },
        {
          "tag": "p",
          "attrs": {},
          "children": [
            "We take reasonable steps to keep the website useful and available, but do not guarantee uninterrupted, error-free or continuously available access. Website information is provided for general information and may be updated, corrected, suspended or removed without notice."
          ]
        },
        {
          "tag": "p",
          "attrs": {},
          "children": [
            "To the extent permitted by law, the website is provided on an \"as available\" basis. These Terms do not exclude any warranty, duty, remedy or liability that cannot lawfully be excluded under Kenyan law or other applicable law. Any additional warranty or service commitment for paid work must be set out in the relevant project agreement."
          ]
        }
      ]
    },
    "\n",
    {
      "tag": "section",
      "attrs": {
        "class": "section",
        "id": "t-liability"
      },
      "children": [
        {
          "tag": "h2",
          "attrs": {},
          "children": [
            "8. Responsibility and liability"
          ]
        },
        {
          "tag": "p",
          "attrs": {},
          "children": [
            "Each party remains responsible for its own acts and omissions. Neither party is responsible for loss to the extent it was caused by the other party, a third party outside its reasonable control, or circumstances for which the law does not impose responsibility. Any agreed allocation or limitation of liability for a paid project must be stated clearly in that project's written agreement and will apply only to the extent enforceable under applicable law."
          ]
        },
        {
          "tag": "p",
          "attrs": {},
          "children": [
            "Nothing in these Terms limits liability for fraud, wilful misconduct, or any other liability that applicable law does not permit a party to limit or exclude."
          ]
        }
      ]
    },
    "\n",
    {
      "tag": "section",
      "attrs": {
        "class": "section",
        "id": "t-changes"
      },
      "children": [
        {
          "tag": "h2",
          "attrs": {},
          "children": [
            "9. Changes to the website or these Terms"
          ]
        },
        {
          "tag": "p",
          "attrs": {},
          "children": [
            "We may change website features or update these Terms to reflect changes in our services, technology or legal obligations. The revised Terms will be posted on this page with a new update date. A change to these website Terms does not amend an already accepted project agreement unless the parties agree in writing or applicable law requires it."
          ]
        }
      ]
    },
    "\n",
    {
      "tag": "section",
      "attrs": {
        "class": "section",
        "id": "t-law"
      },
      "children": [
        {
          "tag": "h2",
          "attrs": {},
          "children": [
            "10. Governing law and disputes"
          ]
        },
        {
          "tag": "p",
          "attrs": {},
          "children": [
            "These Terms are governed by the laws of the Republic of Kenya. If a dispute arises about website use, the parties should first try to resolve it through good-faith communication. If it cannot be resolved informally, either party may use the dispute-resolution procedures and courts with jurisdiction under applicable Kenyan law. This clause does not prevent a consumer from exercising a statutory right to approach a competent authority or court."
          ]
        }
      ]
    },
    "\n",
    {
      "tag": "section",
      "attrs": {
        "class": "section",
        "id": "t-contact"
      },
      "children": [
        {
          "tag": "h2",
          "attrs": {},
          "children": [
            "11. Contact"
          ]
        },
        {
          "tag": "p",
          "attrs": {},
          "children": [
            "For questions about these Terms or the website, contact:"
          ]
        },
        {
          "tag": "div",
          "attrs": {
            "class": "contact-card"
          },
          "children": [
            {
              "tag": "div",
              "attrs": {},
              "children": [
                {
                  "tag": "div",
                  "attrs": {
                    "class": "contact-label"
                  },
                  "children": [
                    "Business operator"
                  ]
                },
                {
                  "tag": "div",
                  "attrs": {
                    "class": "contact-val"
                  },
                  "children": [
                    "Enosh Yeswa · VEXNOVA LABS"
                  ]
                }
              ]
            },
            {
              "tag": "div",
              "attrs": {},
              "children": [
                {
                  "tag": "div",
                  "attrs": {
                    "class": "contact-label"
                  },
                  "children": [
                    "Email"
                  ]
                },
                {
                  "tag": "a",
                  "attrs": {
                    "class": "contact-val",
                    "href": "mailto:vexnovaservice@gmail.com"
                  },
                  "children": [
                    "vexnovaservice@gmail.com"
                  ]
                }
              ]
            },
            {
              "tag": "div",
              "attrs": {},
              "children": [
                {
                  "tag": "div",
                  "attrs": {
                    "class": "contact-label"
                  },
                  "children": [
                    "Telephone / WhatsApp"
                  ]
                },
                {
                  "tag": "a",
                  "attrs": {
                    "class": "contact-val",
                    "href": "https://wa.me/254798303978"
                  },
                  "children": [
                    "+254 798 303 978"
                  ]
                }
              ]
            },
            {
              "tag": "div",
              "attrs": {},
              "children": [
                {
                  "tag": "div",
                  "attrs": {
                    "class": "contact-label"
                  },
                  "children": [
                    "Location"
                  ]
                },
                {
                  "tag": "div",
                  "attrs": {
                    "class": "contact-val"
                  },
                  "children": [
                    "Kakamega, Kenya"
                  ]
                }
              ]
            }
          ]
        }
      ]
    },
    "\n"
  ]
} satisfies Record<"privacy" | "terms", LegalContentNode[]>;
