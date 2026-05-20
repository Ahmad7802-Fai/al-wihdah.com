const VERIFIED_STATUS = [
  "verified",
  "approve",
  "approved",
];

export function hasVerifiedDocument(
  documents: any[] = [],
  types: string[] = []
) {

  return documents.some(
    (doc) =>
      types.includes(doc?.type) &&
      VERIFIED_STATUS.includes(
        String(
          doc?.status || "verified"
        ).toLowerCase()
      )
  );
}

export function getApplicationChecklist(
  documents: any[] = []
) {

  return [

    {
      key: "passport",
      label: "Passport Uploaded",

      completed:
        hasVerifiedDocument(
          documents,
          [
            "passport",
            "paspor",
          ]
        ),
    },

    {
      key: "ktp",
      label: "KTP Verified",

      completed:
        hasVerifiedDocument(
          documents,
          ["ktp"]
        ),
    },

    {
      key: "education",
      label: "Education Document",

      completed:
        hasVerifiedDocument(
          documents,
          [
            "ijazah",
            "education",
          ]
        ),
    },

    {
      key: "medical",
      label: "Medical Checkup",

      completed:
        hasVerifiedDocument(
          documents,
          [
            "medical",
            "medical_certificate",
          ]
        ),
    },

  ];
}