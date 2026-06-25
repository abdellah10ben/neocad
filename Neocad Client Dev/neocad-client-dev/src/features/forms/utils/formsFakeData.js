export const formsFakeData = [
  {
    _id: "1",
    name: "Contrôle qualité",
    type: {
      _id: "1",
      name: "Controls",
    },
    description: "Pour les types A4 et C12, toitures et structures.",
    created_at: "2022-11-22T13:00:00.000+00:00",
    //stocker ailleurs le task_id
    tasks_id: [
      {
        _id: "63d8e3817a8a0c0196cc2ee0",
        name: "Réception béton",
        is_completed: true,
        start_date: "2022-12-25T13:00:00.000+00:00",
        end_date: "2022-12-25T14:00:00.000+00:00",
      },
      {
        _id: "63d915567a8a0c0196cc3245",
        name: "Application béton",
        is_completed: true,
        start_date: "2022-12-25T15:00:00.000+00:00",
        end_date: "2022-12-26T19:00:00.000+00:00",
      },
    ],
    formFields: [
      {
        _id: 1,
        title: "Coffrage",
        fields: [
          {
            _id: "29",
            label: "Ouvrage",
            fieldType: {
              _id: "1",
              name: "textarea",
            },
          },
          {
            _id: "31",
            label: "Type d'ouvrage",
            fieldType: {
              _id: "1",
              name: "textarea",
            },
          },
          {
            _id: "28",
            label: "Qualité",
            fieldType: {
              _id: "1",
              name: "textarea",
            },
          },
          {
            _id: "14",
            label: "Calpinage",
            fieldType: {
              _id: "1",
              name: "textarea",
            },
          },
          {
            _id: "16",
            label: "Arases",
            fieldType: {
              _id: "1",
              name: "textarea",
            },
          },
          {
            _id: "17",
            label: "Stabilité",
            fieldType: {
              _id: "1",
              name: "textarea",
            },
          },
          {
            _id: "72",
            label: "Réglages",
            fieldType: {
              _id: "1",
              name: "textarea",
            },
          },
          {
            _id: "34",
            label: "Propreté et hulage",
            fieldType: {
              _id: "1",
              name: "textarea",
            },
          },
          {
            _id: "12",
            label: "Niveau de fond de fouille",
            fieldType: {
              _id: "4",
              name: "checkbox",
            },
          },
          {
            _id: "13",
            label: "Implantation",
            fieldType: {
              _id: "4",
              name: "checkbox",
            },
          },
          {
            _id: "90",
            label: "Date de vérification",
            fieldType: {
              _id: "3",
              name: "date",
            },
          },
          {
            _id: "92",
            label: "Document de vérification",
            fieldType: {
              _id: "5",
              name: "file",
            },
          },
        ],
      },
      {
        _id: 3,
        title: "Ferraillage",
        fields: [
          {
            _id: "12",
            label: "Nombre et diamètre",
            fieldType: {
              _id: "1",
              name: "textarea",
            },
          },
          {
            _id: "13",
            label: "Recouvrements",
            fieldType: {
              _id: "1",
              name: "textarea",
            },
          },
          {
            _id: "29",
            label: "Identification",
            fieldType: {
              _id: "4",
              name: "checkbox",
            },
          },
          {
            _id: "31",
            label: "Propreté",
            fieldType: {
              _id: "4",
              name: "checkbox",
            },
          },
          {
            _id: "28",
            label: "Position",
            fieldType: {
              _id: "4",
              name: "checkbox",
            },
          },
          {
            _id: "14",
            label: "Longueurs de scellement",
            fieldType: {
              _id: "4",
              name: "checkbox",
            },
          },
          {
            _id: "56",
            label: "Espacement",
            select_option: [
              { name: "Approuvé", _id: "8978" },
              { name: "En attente", _id: "98782" },
              { name: "Désapprouvé", _id: "451" },
            ],
            fieldType: {
              _id: "2",
              name: "select",
            },
          },
        ],
      },
    ],
  },
];
const formInstance = {
  form_template_id: "7873",
  user_id: "978967",
  validated: true,
  task_id: "87986",
  date: "2023-01-22T13:00:00.000+00:00",
  form_answer: [{ form_template_formField_id: "14", value: "la réponse" }],
};
