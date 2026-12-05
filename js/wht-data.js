/* ==========================================================================
   wht-data.js — FBR withholding tax rates and slabs, Tax Years 2021 to 2027
   Converted 1:1 from the original plugin's data.php. To change a rate, edit it here.
   Structure: WHT_DATA[taxYear][sectionKey] = { label, short, natures, ref, desc, rates[], slabs[] }
   ========================================================================== */
(function () {
  'use strict';
  var mergeRows = function () { return Array.prototype.concat.apply([], arguments); };

  window.WHT_DATA = (function (mergeRows) {


    const sal_2021 = [
        { 'from' : 0,        'to' : 600000,   'fixed' : 0,        'rate' : 0,    'over' : 0,        'label' : 'Up to Rs.600,000'                    },
        { 'from' : 600001,   'to' : 1200000,  'fixed' : 0,        'rate' : 5,    'over' : 600000,   'label' : 'Rs.600,001 – Rs.1,200,000'           },
        { 'from' : 1200001,  'to' : 1800000,  'fixed' : 30000,    'rate' : 10,   'over' : 1200000,  'label' : 'Rs.1,200,001 – Rs.1,800,000'         },
        { 'from' : 1800001,  'to' : 2500000,  'fixed' : 90000,    'rate' : 15,   'over' : 1800000,  'label' : 'Rs.1,800,001 – Rs.2,500,000'         },
        { 'from' : 2500001,  'to' : 3500000,  'fixed' : 195000,   'rate' : 17.5, 'over' : 2500000,  'label' : 'Rs.2,500,001 – Rs.3,500,000'         },
        { 'from' : 3500001,  'to' : 5000000,  'fixed' : 370000,   'rate' : 20,   'over' : 3500000,  'label' : 'Rs.3,500,001 – Rs.5,000,000'         },
        { 'from' : 5000001,  'to' : 8000000,  'fixed' : 670000,   'rate' : 22.5, 'over' : 5000000,  'label' : 'Rs.5,000,001 – Rs.8,000,000'         },
        { 'from' : 8000001,  'to' : 12000000, 'fixed' : 1345000,  'rate' : 25,   'over' : 8000000,  'label' : 'Rs.8,000,001 – Rs.12,000,000'        },
        { 'from' : 12000001, 'to' : 30000000, 'fixed' : 2345000,  'rate' : 27.5, 'over' : 12000000, 'label' : 'Rs.12,000,001 – Rs.30,000,000'       },
        { 'from' : 30000001, 'to' : 50000000, 'fixed' : 7295000,  'rate' : 30,   'over' : 30000000, 'label' : 'Rs.30,000,001 – Rs.50,000,000'       },
        { 'from' : 50000001, 'to' : 75000000, 'fixed' : 13295000, 'rate' : 32.5, 'over' : 50000000, 'label' : 'Rs.50,000,001 – Rs.75,000,000'       },
        { 'from' : 75000001, 'to' : null,     'fixed' : 21420000, 'rate' : 35,   'over' : 75000000, 'label' : 'Above Rs.75,000,000'                 },
    ];

    const sal_2022 = sal_2021;

    const sal_2023 = [
        { 'from' : 0,        'to' : 600000,   'fixed' : 0,        'rate' : 0,    'over' : 0,        'label' : 'Up to Rs.600,000'                    },
        { 'from' : 600001,   'to' : 1200000,  'fixed' : 0,        'rate' : 2.5,  'over' : 600000,   'label' : 'Rs.600,001 – Rs.1,200,000'           },
        { 'from' : 1200001,  'to' : 2400000,  'fixed' : 15000,    'rate' : 12.5, 'over' : 1200000,  'label' : 'Rs.1,200,001 – Rs.2,400,000'         },
        { 'from' : 2400001,  'to' : 3600000,  'fixed' : 165000,   'rate' : 20,   'over' : 2400000,  'label' : 'Rs.2,400,001 – Rs.3,600,000'         },
        { 'from' : 3600001,  'to' : 6000000,  'fixed' : 405000,   'rate' : 25,   'over' : 3600000,  'label' : 'Rs.3,600,001 – Rs.6,000,000'         },
        { 'from' : 6000001,  'to' : 12000000, 'fixed' : 1005000,  'rate' : 32.5, 'over' : 6000000,  'label' : 'Rs.6,000,001 – Rs.12,000,000'        },
        { 'from' : 12000001, 'to' : null,     'fixed' : 2955000,  'rate' : 35,   'over' : 12000000, 'label' : 'Above Rs.12,000,000'                 },
    ];

    const sal_2024 = [
        { 'from' : 0,        'to' : 600000,   'fixed' : 0,        'rate' : 0,    'over' : 0,        'label' : 'Up to Rs.600,000'                    },
        { 'from' : 600001,   'to' : 1200000,  'fixed' : 0,        'rate' : 2.5,  'over' : 600000,   'label' : 'Rs.600,001 – Rs.1,200,000'           },
        { 'from' : 1200001,  'to' : 2400000,  'fixed' : 15000,    'rate' : 12.5, 'over' : 1200000,  'label' : 'Rs.1,200,001 – Rs.2,400,000'         },
        { 'from' : 2400001,  'to' : 3600000,  'fixed' : 165000,   'rate' : 22.5, 'over' : 2400000,  'label' : 'Rs.2,400,001 – Rs.3,600,000'         },
        { 'from' : 3600001,  'to' : 6000000,  'fixed' : 435000,   'rate' : 27.5, 'over' : 3600000,  'label' : 'Rs.3,600,001 – Rs.6,000,000'         },
        { 'from' : 6000001,  'to' : null,     'fixed' : 1095000,  'rate' : 35,   'over' : 6000000,  'label' : 'Above Rs.6,000,000'                  },
    ];

    const sal_2025 = [
        { 'from' : 0,        'to' : 600000,   'fixed' : 0,       'rate' : 0,   'over' : 0,        'label' : 'Up to Rs.600,000'                    },
        { 'from' : 600001,   'to' : 1200000,  'fixed' : 0,       'rate' : 5,   'over' : 600000,   'label' : 'Rs.600,001 – Rs.1,200,000'           },
        { 'from' : 1200001,  'to' : 2200000,  'fixed' : 30000,   'rate' : 15,  'over' : 1200000,  'label' : 'Rs.1,200,001 – Rs.2,200,000'         },
        { 'from' : 2200001,  'to' : 3200000,  'fixed' : 180000,  'rate' : 25,  'over' : 2200000,  'label' : 'Rs.2,200,001 – Rs.3,200,000'         },
        { 'from' : 3200001,  'to' : 4100000,  'fixed' : 430000,  'rate' : 30,  'over' : 3200000,  'label' : 'Rs.3,200,001 – Rs.4,100,000'         },
        { 'from' : 4100001,  'to' : null,     'fixed' : 700000,  'rate' : 35,  'over' : 4100000,  'label' : 'Above Rs.4,100,000'                  },
    ];

    const sal_2026 = [
        { 'from' : 0,        'to' : 600000,   'fixed' : 0,       'rate' : 0,   'over' : 0,        'label' : 'Up to Rs.600,000'                    },
        { 'from' : 600001,   'to' : 1200000,  'fixed' : 0,       'rate' : 1,   'over' : 600000,   'label' : 'Rs.600,001 – Rs.1,200,000'           },
        { 'from' : 1200001,  'to' : 2200000,  'fixed' : 6000,    'rate' : 11,  'over' : 1200000,  'label' : 'Rs.1,200,001 – Rs.2,200,000'         },
        { 'from' : 2200001,  'to' : 3200000,  'fixed' : 116000,  'rate' : 23,  'over' : 2200000,  'label' : 'Rs.2,200,001 – Rs.3,200,000'         },
        { 'from' : 3200001,  'to' : 4100000,  'fixed' : 346000,  'rate' : 30,  'over' : 3200000,  'label' : 'Rs.3,200,001 – Rs.4,100,000'         },
        { 'from' : 4100001,  'to' : null,     'fixed' : 616000,  'rate' : 35,  'over' : 4100000,  'label' : 'Above Rs.4,100,000'                  },
    ];

    const sal_2027 = [
        { 'from' : 0,        'to' : 600000,   'fixed' : 0,       'rate' : 0,  'over' : 0,        'label' : 'Up to Rs.600,000'                    },
        { 'from' : 600001,   'to' : 1200000,  'fixed' : 0,       'rate' : 1,  'over' : 600000,   'label' : 'Rs.600,001 – Rs.1,200,000'           },
        { 'from' : 1200001,  'to' : 2200000,  'fixed' : 6000,    'rate' : 11, 'over' : 1200000,  'label' : 'Rs.1,200,001 – Rs.2,200,000'         },
        { 'from' : 2200001,  'to' : 3200000,  'fixed' : 116000,  'rate' : 20, 'over' : 2200000,  'label' : 'Rs.2,200,001 – Rs.3,200,000'         },
        { 'from' : 3200001,  'to' : 4100000,  'fixed' : 316000,  'rate' : 25, 'over' : 3200000,  'label' : 'Rs.3,200,001 – Rs.4,100,000'         },
        { 'from' : 4100001,  'to' : 5600000,  'fixed' : 541000,  'rate' : 29, 'over' : 4100000,  'label' : 'Rs.4,100,001 – Rs.5,600,000'         },
        { 'from' : 5600001,  'to' : 7000000,  'fixed' : 976000,  'rate' : 32, 'over' : 5600000,  'label' : 'Rs.5,600,001 – Rs.7,000,000'        },
        { 'from' : 7000001,  'to' : null,     'fixed' : 1424000, 'rate' : 35, 'over' : 7000000,  'label' : 'Above Rs.7,000,000'                 },
    ];

    const biz_2021_slabs = [
        { 'from' : 0,        'to' : 400000,   'fixed' : 0,        'rate' : 0,    'over' : 0,        'label' : 'Up to Rs.400,000'                    },
        { 'from' : 400001,   'to' : 600000,   'fixed' : 0,        'rate' : 5,    'over' : 400000,   'label' : 'Rs.400,001 – Rs.600,000'             },
        { 'from' : 600001,   'to' : 1200000,  'fixed' : 10000,    'rate' : 10,   'over' : 600000,   'label' : 'Rs.600,001 – Rs.1,200,000'           },
        { 'from' : 1200001,  'to' : 2400000,  'fixed' : 70000,    'rate' : 15,   'over' : 1200000,  'label' : 'Rs.1,200,001 – Rs.2,400,000'         },
        { 'from' : 2400001,  'to' : 3000000,  'fixed' : 250000,   'rate' : 20,   'over' : 2400000,  'label' : 'Rs.2,400,001 – Rs.3,000,000'         },
        { 'from' : 3000001,  'to' : 4000000,  'fixed' : 370000,   'rate' : 25,   'over' : 3000000,  'label' : 'Rs.3,000,001 – Rs.4,000,000'         },
        { 'from' : 4000001,  'to' : 6000000,  'fixed' : 620000,   'rate' : 30,   'over' : 4000000,  'label' : 'Rs.4,000,001 – Rs.6,000,000'         },
        { 'from' : 6000001,  'to' : null,     'fixed' : 1220000,  'rate' : 35, 'over' : 6000000,  'label' : 'Above Rs.6,000,000'                    },
    ];

    const biz_2022_slabs = biz_2021_slabs;

    const biz_2023_slabs = [
        { 'from' : 0,        'to' : 600000,   'fixed' : 0,        'rate' : 0,    'over' : 0,        'label' : 'Up to Rs.600,000'                    },
        { 'from' : 600001,   'to' : 800000,   'fixed' : 0,        'rate' : 5,    'over' : 600000,   'label' : 'Rs.600,001 – Rs.8,00,000'           },
        { 'from' : 800001,   'to' : 1200000,  'fixed' : 10000,    'rate' : 12.5, 'over' : 800000,   'label' : 'Rs.8,00,001 – Rs.1,200,000'         },
        { 'from' : 1200001,  'to' : 2400000,  'fixed' : 60000,    'rate' : 17.5, 'over' : 1200000,  'label' : 'Rs.1,200,001 – Rs.2,400,000'         },
        { 'from' : 2400001,  'to' : 3000000,  'fixed' : 270000,   'rate' : 22.5, 'over' : 2400000,  'label' : 'Rs.2,400,001 – Rs.3,000,000'         },
        { 'from' : 3000001,  'to' : 4000000,  'fixed' : 405000,   'rate' : 27.5, 'over' : 3000000,  'label' : 'Rs.3,000,001 – Rs.4,000,000'         },
        { 'from' : 4000001,  'to' : 6000000,  'fixed' : 680000,   'rate' : 32.5, 'over' : 4000000,  'label' : 'Rs.4,000,001 – Rs.6,000,000'         },
        { 'from' : 6000001,  'to' : null,     'fixed' : 1330000,  'rate' : 35,   'over' : 6000000,  'label' : 'Above Rs.6,000,000'                  },
    ];

    const biz_2024_slabs = [
        { 'from' : 0,        'to' : 600000,   'fixed' : 0,        'rate' : 0,    'over' : 0,        'label' : 'Up to Rs.600,000'                    },
        { 'from' : 600001,   'to' : 800000,   'fixed' : 0,        'rate' : 7.5,  'over' : 600000,   'label' : 'Rs.600,001 – Rs.800,000'           },
        { 'from' : 800001,   'to' : 1200000,  'fixed' : 15000,    'rate' : 15,   'over' : 800000,   'label' : 'Rs.800,001 – Rs.1,200,000'         },
        { 'from' : 1200001,  'to' : 2400000,  'fixed' : 75000,    'rate' : 20,   'over' : 1200000,  'label' : 'Rs.1,200,001 – Rs.2,400,000'         },
        { 'from' : 2400001,  'to' : 3000000,  'fixed' : 315000,   'rate' : 25,   'over' : 2400000,  'label' : 'Rs.2,400,001 – Rs.3,000,000'         },
        { 'from' : 3000001,  'to' : 4000000,  'fixed' : 465000,   'rate' : 30,   'over' : 3000000,  'label' : 'Rs.3,000,001 – Rs.4,000,000'         },
        { 'from' : 4000001,  'to' : null,     'fixed' : 765000,   'rate' : 35,   'over' : 4000000,  'label' : 'Above Rs.4,000,000'                  },
    ];

    const biz_2025_slabs = [
        { 'from' : 0,        'to' : 600000,   'fixed' : 0,       'rate' : 0,    'over' : 0,        'label' : 'Up to Rs.600,000'                    },
        { 'from' : 600001,   'to' : 1200000,  'fixed' : 0,       'rate' : 15,   'over' : 600000,   'label' : 'Rs.600,001 – Rs.1,200,000'           },
        { 'from' : 1200001,  'to' : 1600000,  'fixed' : 90000,   'rate' : 20,   'over' : 1200000,  'label' : 'Rs.1,200,001 – Rs.1,600,000'         },
        { 'from' : 1600001,  'to' : 3200000,  'fixed' : 170000,  'rate' : 30,   'over' : 1600000,  'label' : 'Rs.1,600,001 – Rs.3,200,000'         },
        { 'from' : 3200001,  'to' : 5600000,  'fixed' : 650000,  'rate' : 40,   'over' : 3200000,  'label' : 'Rs.3,200,001 – Rs.5,600,000'         },
        { 'from' : 5600001,  'to' : null,     'fixed' : 1610000, 'rate' : 45,   'over' : 5600000,  'label' : 'Above Rs.5,600,000'                  },
    ];

    const biz_2026_slabs = biz_2025_slabs;

    const biz_2027_slabs = biz_2025_slabs;

    const rent_slabs_2021 = [
        { 'from' : 0,        'to' : 200000,   'fixed' : 0,       'rate' : 0,   'over' : 0,        'label' : 'Up to Rs.200,000'                    },
        { 'from' : 200001,   'to' : 600000,   'fixed' : 0,       'rate' : 5,   'over' : 200000,   'label' : 'Rs.200,001 – Rs.600,000'             },
        { 'from' : 600001,   'to' : 1000000,  'fixed' : 20000,   'rate' : 10,  'over' : 600000,   'label' : 'Rs.600,001 – Rs.1,000,000'           },
        { 'from' : 1000001,  'to' : 2000000,  'fixed' : 60000,   'rate' : 15,  'over' : 1000000,  'label' : 'Rs.1,000,001 – Rs.2,000,000'           },
        { 'from' : 2000001,  'to' : null,     'fixed' : 210000,  'rate' : 20,  'over' : 2000000,  'label' : 'Above Rs.2,000,000'                  },
    ];

    const rent_slabs_2022 = [
        { 'from' : 0,        'to' : 300000,   'fixed' : 0,       'rate' : 0,   'over' : 0,        'label' : 'Up to Rs.300,000'                    },
        { 'from' : 300001,   'to' : 600000,   'fixed' : 0,       'rate' : 5,   'over' : 300000,   'label' : 'Rs.300,001 – Rs.600,000'             },
        { 'from' : 600001,   'to' : 2000000,  'fixed' : 15000,   'rate' : 10,  'over' : 600000,   'label' : 'Rs.600,001 – Rs.2,000,000'           },
        { 'from' : 2000001,  'to' : null,     'fixed' : 155000,  'rate' : 25,  'over' : 2000000,  'label' : 'Above Rs.2,000,000'                  },
    ];

    const import_rates = [
        { 'desc' : 'Goods — Part-I of 12th Schedule',                          'atl' : 1,   'non_atl' : 2   },
        { 'desc' : 'Goods — Part-II of 12th Schedule',                         'atl' : 2,   'non_atl' : 4   },
        { 'desc' : 'Goods — Part-II, Commercial Importer',                     'atl' : 3.5, 'non_atl' : 7   },
        { 'desc' : 'Goods — Part-III of 12th Schedule',                        'atl' : 5.5, 'non_atl' : 11  },
        { 'desc' : 'Goods — Part-III, Commercial Importer',                    'atl' : 6,   'non_atl' : 12  },
        { 'desc' : 'Proviso 1(a) — Manufacturers (SRO 1125(I)/2011)',          'atl' : 1,   'non_atl' : 2   },
        { 'desc' : 'Proviso 1(b) — Pharma Products',                           'atl' : 4,   'non_atl' : 8   },
        { 'desc' : 'Proviso 1(c) — CKD Kits for Electric Vehicles',            'atl' : 1,   'non_atl' : 2   },
        { 'desc' : 'Mobile Phones PCT 8517.1219',    'atl' : null, 'non_atl' : null, 'note' : 'Fixed amount slabs — ATL: Rs.70 to Rs.11,500 | Non-ATL: Rs.140 to Rs.23,000' },
        { 'desc' : 'Mobile Phones PCT 8517.1211',    'atl' : null, 'non_atl' : null, 'note' : 'Fixed amount slabs — ATL: Rs.0 to Rs.5,200 | Non-ATL: Rs.0 to Rs.10,400'    },
    ];

    const prizes_rates = [
        { 'desc' : 'Prize Bond or Cross-word Puzzle',                           'atl' : 15, 'non_atl' : 30 },
        { 'desc' : 'Raffle / Lottery / Quiz / Prize on Sale Promotion',         'atl' : 20, 'non_atl' : 40 },
    ];

    const brokerage_rates = [
        { 'desc' : 'Advertising Agents',                                        'atl' : 10, 'non_atl' : 20 },
        { 'desc' : 'Life Insurance Agents — commission < Rs.0.5M per annum',    'atl' : 8,  'non_atl' : 16 },
        { 'desc' : 'Other persons not covered above',                           'atl' : 12, 'non_atl' : 24 },
    ];

    const auction_rates = [
        { 'desc' : 'Any property or goods (other than immovable property)',     'atl' : 10, 'non_atl' : 20 },
        { 'desc' : 'Immovable property / Pakistan Railways train auction',      'atl' : 5,  'non_atl' : 10 },
    ];

    const functions_rates = [
        { 'desc' : 'Total bill — person arranging or holding a function',       'atl' : 10, 'non_atl' : 20 },
    ];

    const remit_rates = [
        { 'desc' : 'Amount remitted abroad via credit / debit / prepaid card',  'atl' : 5,  'non_atl' : 10 },
    ];

    const bonus_rates = [
        { 'desc' : 'Bonus shares (on day\'s closing market price)',             'atl' : 10, 'non_atl' : 20 },
    ];

    const petrol_rates = [
        { 'desc' : 'Commission / margin of petroleum product dealer',           'atl' : 12, 'non_atl' : 24 },
    ];

    const sec152_base = [
        { 'desc' : 'Sub-section (1) — General non-resident payment',                      'atl' : 15,  'non_atl' : null, 'note' : 'No change for Non-ATL' },
        { 'desc' : 'Sub-section (1A) — Royalty / fee for technical services',             'atl' : 7,   'non_atl' : null  },
        { 'desc' : 'Sub-section (1AA) — Insurance / re-insurance premium',                'atl' : 5,   'non_atl' : null  },
        { 'desc' : 'Sub-section (1AAA) — Advertisement via foreign media',                'atl' : 10,  'non_atl' : null  },
        { 'desc' : 'Sub-section (1BA) — Profit on debt to non-resident',                  'atl' : 20,  'non_atl' : null  },
        { 'desc' : 'Sub-section (1C) — Sale of goods to non-resident',                    'atl' : 10,  'non_atl' : null  },
        { 'desc' : 'Sub-section (1D) — Contracts (other than goods/services)',            'atl' : 10,  'non_atl' : null  },
        { 'desc' : 'Sub-section (1DA) — Shipping income',                                 'atl' : 10,  'non_atl' : null  },
        { 'desc' : 'Sub-section (1DB-a) — Sukuk: sukuk-holder is a Company',              'atl' : 25,  'non_atl' : null  },
        { 'desc' : 'Sub-section (1DB-b) — Sukuk: Individual/AOP, return > Rs.1M',         'atl' : 12.5,'non_atl' : null  },
        { 'desc' : 'Sub-section (1DB-c) — Sukuk: Individual/AOP, return ≤ Rs.1M',         'atl' : 10,  'non_atl' : null  },
        { 'desc' : '152(2A)(a) — Sale of goods: Company',                                 'atl' : 5,   'non_atl' : 10    },
        { 'desc' : '152(2A)(a) — Sale of goods: Other than Company',                      'atl' : 5.5, 'non_atl' : 11    },
    ];

    const sec152_ty2024_extra = [
        { 'desc' : '152(2A)(b) — Rendering of certain services (IT/specific)',            'atl' : 4,  'non_atl' : 8   },
        { 'desc' : '152(2A)(b) — Rendering of services: Company',                         'atl' : 9,  'non_atl' : 18  },
        { 'desc' : '152(2A)(b) — Rendering of services: Other than Company',              'atl' : 11, 'non_atl' : 22  },
        { 'desc' : '152(2A)(c) — Contracts: Sports persons',                              'atl' : 10, 'non_atl' : 20  },
        { 'desc' : '152(2A)(c) — Contracts: Other than sports persons',                   'atl' : 8,  'non_atl' : 16  },
    ];

    const sec152_ty2526_extra = [
        { 'desc' : '152(2A)(b) — IT services & IT-Enabled services (Sec 2 definition)',   'atl' : 4,  'non_atl' : 8   },
        { 'desc' : '152(2A)(b) — Other services (not IT/IT-enabled)',                     'atl' : 8,  'non_atl' : 16  },
        { 'desc' : '152(2A)(b) — Other services, gross-amount basis (Div-II para 5)',     'atl' : 15, 'non_atl' : 30  },
        { 'desc' : '152(2A)(c) — Contracts: Sports persons',                              'atl' : 15, 'non_atl' : 30, 'note' : 'Increased from 10% under Finance Act 2024' },
        { 'desc' : '152(2A)(c) — Contracts: Other than sports persons',                   'atl' : 8,  'non_atl' : 16  },
    ];

    return {

        'TY2027' : {

            '148' : {
                'label'     : 'Section 148 — Imports',
                'short'     : 'Imports',
                'natures'   : [ 'adjustable', 'final' ],
                'ref'       : 'Part-II of First Schedule r/w R.1 of 10th Schedule',
                'desc'      : 'Import WHT rates under Finance Act 2026. Standard commercial and industrial import tax rates apply.',
                'has_slabs' : false,
                'rates'     : import_rates,
            },

            '149' : {
                'label'     : 'Section 149 — Salary',
                'short'     : 'Salary',
                'natures'   : [ 'adjustable' ],
                'ref'       : 'Division-I, Part-I of First Schedule r/w R.10(a) of 10th Schedule',
                'desc'      : 'Salary slabs revised under Finance Act 2026 with a new 8-bracket progressive schedule. The previous 9% surcharge on salaried individuals has been abolished. <strong>Enter the employee\'s annual taxable salary.</strong>',
                'has_slabs' : true,
                'slab_type' : 'salary',
                'slab_note' : 'Finance Act 2026 — Annual Taxable Salary Slabs',
                'slabs'     : sal_2027,
                'rates'     : [
                    { 'desc' : 'Annual Taxable Salary — progressive slab (see slabs above)', 'atl' : 'slab', 'non_atl' : 'slab' },
                ],
            },

            '150' : {
                'label'   : 'Section 150 — Dividend',
                'short'   : 'Dividend',
                'natures' : [ 'final' ],
                'ref'     : 'Division-I, Part-III of First Schedule r/w R.1 of 10th Schedule',
                'desc'    : 'Tax withheld on dividend distribution by companies under Finance Act 2026.',
                'has_slabs' : false,
                'rates'   : [
                    { 'desc' : '(a) IPPs — pass-through dividend',                             'atl' : 7.5, 'non_atl' : 15  },
                    { 'desc' : '(b) REIT and other general cases',                             'atl' : 15,  'non_atl' : 30  },
                    { 'desc' : '(ba) Mutual Funds — 50% or more income from profit on debt',             'atl' : 25,  'non_atl' : 50  },
                    { 'desc' : '(c) REIT scheme dividend from Special Purpose Vehicle',                   'atl' : 0,   'non_atl' : 0   },
                    { 'desc' : '(d) Others — dividend from SPV',                                          'atl' : 35,  'non_atl' : 70  },
                    { 'desc' : 'Company — no tax payable (exemption / losses / credits)',                 'atl' : 25,  'non_atl' : 50  },
                ],
            },

            '151' : {
                'label'   : 'Section 151 — Profit on Debt',
                'short'   : 'Profit on Debt',
                'natures' : [ 'final', 'adjustable' ],
                'ref'     : 'Division-IA & IB, Part-III of First Schedule r/w R.1 of 10th Schedule',
                'desc'    : 'Profit on debt WHT rates under Finance Act 2026.',
                'has_slabs' : false,
                'rates'   : [
                    { 'desc' : 'Banking company / financial institution — account or deposit',            'atl' : 20,  'non_atl' : 40  },
                    { 'desc' : 'Government securities — paid to any person other than individual',        'atl' : 20,  'non_atl' : 40  },
                    { 'desc' : 'Other cases — Division-IA',                                              'atl' : 15,  'non_atl' : 30  },
                    { 'desc' : 'Sukuk profit — sukuk-holder is a Company',                               'atl' : 25,  'non_atl' : 50  },
                    { 'desc' : 'Sukuk profit — Individual/AOP, return > Rs.1,000,000',                   'atl' : 12.5,'non_atl' : 25  },
                    { 'desc' : 'Sukuk profit — Individual/AOP, return ≤ Rs.1,000,000',                   'atl' : 10,  'non_atl' : 20  },
                ],
            },

            '151A' : {
                'label'   : 'Section 151A — Gain on Debt Securities',
                'short'   : 'Gain on Debt Securities',
                'natures' : [ 'final', 'adjustable' ],
                'ref'     : 'Division-IIIAA of Part-III of First Schedule',
                'desc'    : 'WHT on capital gain arising from the disposal of certain debt securities updated under Finance Act 2026 to 20% (ATL) / 40% (Non-ATL). <strong>Enter the gross capital gain amount.</strong>',
                'has_slabs' : false,
                'rates'   : [
                    { 'desc' : 'Capital gain on disposal of certain debt securities', 'atl' : 20, 'non_atl' : 40, 'note' : 'Updated under Finance Act 2026' },
                ],
            },

            '151B' : {
                'label'   : 'Section 151B — Life Insurance Payouts (NEW)',
                'short'   : 'Life Insurance Payouts',
                'natures' : [ 'final', 'adjustable' ],
                'ref'     : 'Finance Act 2026 Provision',
                'desc'    : 'NEW section introduced by Finance Act 2026 on early surrender or payout proceeds of life insurance policies. <strong>Enter the gross payout amount.</strong>',
                'has_slabs' : false,
                'rates'   : [
                    { 'desc' : 'Early surrender or payout proceeds within 1 year',    'atl' : 15, 'non_atl' : 30, 'note' : 'NEW under Finance Act 2026' },
                    { 'desc' : 'Early surrender or payout proceeds within 1 to 4 years', 'atl' : 10, 'non_atl' : 20, 'note' : 'NEW under Finance Act 2026' },
                ],
            },

            '152' : {
                'label'   : 'Section 152 — Payments to Non-Residents',
                'short'   : 'Non-Residents',
                'natures' : [ 'final', 'adjustable' ],
                'ref'     : 'Division-II & IV, Part-I & III of First Schedule',
                'desc'    : 'Withholding tax on payments made to non-resident persons under Finance Act 2026.',
                'has_slabs' : false,
                'rates'   : mergeRows( sec152_base, sec152_ty2526_extra ),
            },

            '153' : {
                'label'   : 'Section 153 — Goods, Services & Contracts',
                'short'   : 'Goods / Services / Contracts',
                'natures' : [ 'adjustable', 'final', 'minimum' ],
                'ref'     : 'Division-III of Part-III of First Schedule r/w R.1 of 10th Schedule',
                'desc'    : 'Finance Act 2026 updates: Specified services adjusted to 7% (ATL) / 14% (Non-ATL); terminal and port operating services added at 12% / 24%; general unspecified services adjusted to 14% / 28%.',
                'has_slabs' : false,
                'rates'   : [
                    { 'desc' : '153(1)(a) — Rice, cotton seed or edible oils',                            'atl' : 1.5, 'non_atl' : 3   },
                    { 'desc' : '153(1)(a) — Toll manufacturing: Company',                                 'atl' : 9,   'non_atl' : 18  },
                    { 'desc' : '153(1)(a) — Goods (non-toll): Company',                                   'atl' : 5,   'non_atl' : 10  },
                    { 'desc' : '153(1)(a) — Toll manufacturing: Any other case',                          'atl' : 11,  'non_atl' : 22  },
                    { 'desc' : '153(1)(a) — Goods (non-toll): Any other case',                            'atl' : 5.5, 'non_atl' : 11  },
                    { 'desc' : '153(1)(b) — Specified services',                                        'atl' : 7,   'non_atl' : 14, 'note' : 'Updated under Finance Act 2026' },
                    { 'desc' : '153(1)(b) — Terminal and port operating services',                      'atl' : 12,  'non_atl' : 24, 'note' : 'NEW category under Finance Act 2026' },
                    { 'desc' : '153(1)(b) — IT & IT-Enabled services',                                  'atl' : 4,   'non_atl' : 8   },
                    { 'desc' : '153(1)(b) — Other unspecified services',                                'atl' : 14,  'non_atl' : 28, 'note' : 'Updated under Finance Act 2026' },
                    { 'desc' : '153(1)(b) — Payments to electronic & print media for advertising',        'atl' : 1.5, 'non_atl' : 3   },
                    { 'desc' : '153(1)(c) — Contracts: Sportsperson',                                     'atl' : 15,  'non_atl' : 30  },
                    { 'desc' : '153(1)(c) — Contracts: Company',                                          'atl' : 7.5, 'non_atl' : 15  },
                    { 'desc' : '153(1)(c) — Contracts: Any other case',                                   'atl' : 8,   'non_atl' : 16  },
                    { 'desc' : '153(2) — Services rendered to exporters / export houses',                 'atl' : 1,   'non_atl' : 2   },
                    { 'desc' : '153(2A) — E-commerce digitally ordered — digital/banking payment',        'atl' : 1,   'non_atl' : 2   },
                    { 'desc' : '153(2A) — E-commerce digitally ordered — cash on delivery (COD)',         'atl' : 2,   'non_atl' : 4   },
                ],
            },

            '154' : {
                'label'   : 'Section 154 — Exports',
                'short'   : 'Exports',
                'natures' : [ 'final', 'minimum' ],
                'ref'     : 'Division-IV of Part-III of First Schedule r/w R.10(c) of 10th Schedule',
                'desc'    : 'Finance Act 2026 sets export proceeds withholding at 1.25% alongside the elimination of the extra 1% advance tax under Section 147(6C).',
                'has_slabs' : false,
                'rates'   : [
                    { 'desc' : 'Sub-section (1) — Direct export proceeds',                               'atl' : 1.25, 'non_atl' : 2.5, 'note' : 'Updated under Finance Act 2026' },
                    { 'desc' : 'Sub-sections (3), (3A), (3B) & (3C) — Indirect exporters',               'atl' : 1.25, 'non_atl' : 2.5, 'note' : 'Updated under Finance Act 2026' },
                ],
            },

            '154A' : {
                'label'   : 'Section 154A — Export of IT Services',
                'short'   : 'Export of IT Services',
                'natures' : [ 'final', 'minimum' ],
                'ref'     : 'Division-IVA of Part-III of First Schedule r/w R.1 of 10th Schedule',
                'desc'    : 'PSEB-registered IT service exporters retain the 0.25% concessional rate, extended through Tax Year 2029 under Finance Act 2026.',
                'has_slabs' : false,
                'rates'   : [
                    { 'desc' : 'IT/software/IT-Enabled services — PSEB registered (extended through TY2029)', 'atl' : 0.25, 'non_atl' : 0.5, 'note' : 'Extended under Finance Act 2026' },
                    { 'desc' : 'Any other export of services',                                            'atl' : 1.25, 'non_atl' : 2.5  },
                ],
            },

            '154B' : {
                'label'   : 'Section 154B — Social Media Content Creators (NEW)',
                'short'   : 'Social Media Creators',
                'natures' : [ 'final', 'minimum' ],
                'ref'     : 'Finance Act 2026 Provision',
                'desc'    : 'NEW section introduced under Finance Act 2026 for withholding tax on receipts of social media content creators. <strong>Enter gross receipts.</strong>',
                'has_slabs' : false,
                'rates'   : [
                    { 'desc' : 'Receipts of social media content creators from foreign/digital platforms', 'atl' : 5, 'non_atl' : 10, 'note' : 'NEW under Finance Act 2026' },
                ],
            },

            '155' : {
                'label'     : 'Section 155 — Rent of Immovable Property',
                'short'     : 'Rent',
                'natures'   : [ 'adjustable', 'final' ],
                'ref'       : 'Division-V of Part-III of First Schedule r/w R.1 of 10th Schedule',
                'desc'      : 'Rent withholding tax under Finance Act 2026. <strong>Enter annual gross rent.</strong>',
                'has_slabs' : true,
                'slab_type' : 'rent',
                'slab_note' : 'Finance Act 2026 — Annual Gross Rent Slabs (Individuals & AOP)',
                'slabs'     : rent_slabs_2022,
                'rates'     : [
                    { 'desc' : 'Individuals & AOP — progressive slab on annual gross rent (see slabs above)', 'atl' : 'slab', 'non_atl' : 'slab' },
                    { 'desc' : 'Company — flat rate',                                                         'atl' : 15,     'non_atl' : 30     },
                ],
            },

            '156'  : {
                'label'     : 'Section 156 — Prizes & Winnings',
                'short'     : 'Prizes & Winnings',
                'natures'   : ['final'],
                'ref'       : 'Division-VI of Part-III of First Schedule r/w R.1 of 10th Schedule',
                'desc'      : 'Tax on prizes and winnings under Finance Act 2026.',
                'has_slabs' : false,
                'rates'     : prizes_rates
            },

            '156A' : {
                'label'     : 'Section 156A — Petroleum Products',
                'short'     : 'Petroleum Products',
                'natures'   : ['final','minimum'],
                'ref'       : 'Division-VIA of Part-III of First Schedule r/w R.1 of 10th Schedule',
                'desc'      : 'Tax on petroleum dealer margin under Finance Act 2026.',
                'has_slabs' : false,
                'rates'     : petrol_rates
            },

            '231AB' : {
                'label'     : 'Section 231AB — Cash Withdrawal (Non-ATL)',
                'short'     : 'Cash Withdrawal',
                'natures'   : [ 'adjustable' ],
                'ref'       : 'Section 231AB of the Income Tax Ordinance, 2001',
                'desc'      : 'Cash withdrawal tax applicable to Non-ATL persons under Finance Act 2026.',
                'has_slabs' : false,
                'rates'     : [
                    { 'desc' : 'Cash withdrawal by Non-ATL person', 'atl' : 0, 'non_atl' : 0.8, 'note' : 'ATL persons: NIL.' },
                ],
            },

            '233'  : {
                'label'     : 'Section 233 — Brokerage & Commission',
                'short'     : 'Brokerage & Commission',
                'natures'   : ['adjustable','final'],
                'ref'       : 'Division-II of Part-IV of First Schedule r/w R.1 of 10th Schedule',
                'desc'      : 'Brokerage and commission WHT under Finance Act 2026.',
                'has_slabs' : false,
                'rates'     : brokerage_rates
            },

            '236A' : {
                'label'     : 'Section 236A — Sale by Public Auction',
                'short'     : 'Public Auction',
                'natures'   : ['adjustable'],
                'ref'       : 'Division-VIII of Part-IV of First Schedule r/w R.1 of 10th Schedule',
                'desc'      : 'Advance tax on public auction under Finance Act 2026.',
                'has_slabs' : false,
                'rates'     : auction_rates
            },

            '236C' : {
                'label'     : 'Section 236C — Transfer of Immovable Property',
                'short'     : 'Property Transfer',
                'natures'   : [ 'adjustable' ],
                'ref'       : 'Division-X of Part-IV of First Schedule r/w R.1 of 10th Schedule',
                'desc'      : 'Finance Act 2026 replaces tiered property transfer rates with a flat ATL structure and removes Late Filer categories. <strong>Enter gross sale consideration.</strong>',
                'has_slabs' : false,
                'rates'     : [
                    { 'desc' : 'Transfer of immovable property — flat ATL structure', 'atl' : 2.75, 'non_atl' : 6, 'note' : 'Updated under Finance Act 2026' },
                ],
            },

            '236CB': {
                'label'     : 'Section 236CB — Functions & Gatherings',
                'short'     : 'Functions & Gatherings',
                'natures'   : ['adjustable'],
                'ref'       : 'Division-XI of Part-IV of First Schedule r/w R.1 of 10th Schedule',
                'desc'      : 'Advance tax on functions under Finance Act 2026.',
                'has_slabs' : false,
                'rates'     : functions_rates
            },

            '236G' : {
                'label'     : 'Section 236G — Sales to Distributors / Dealers / Wholesalers',
                'short'     : 'Distributor / Dealer / Wholesaler Sales',
                'natures'   : [ 'adjustable' ],
                'ref'       : 'Division-XIV of Part-IV of First Schedule r/w R.1 of 10th Schedule',
                'desc'      : 'Advance tax on sales to distributors under Finance Act 2026.',
                'has_slabs' : false,
                'rates'     : [
                    { 'desc' : 'Fertilizer — recipient on ATL of BOTH Sales Tax and Income Tax', 'atl' : 0.25, 'non_atl' : 0.7 },
                    { 'desc' : 'Other than fertilizer supplies', 'atl' : 0.1, 'non_atl' : 2 },
                ],
            },

            '236H' : {
                'label'     : 'Section 236H — Sales to Retailers',
                'short'     : 'Retailer Sales',
                'natures'   : [ 'adjustable' ],
                'ref'       : 'Division-XV of Part-IV of First Schedule r/w R.1 of 10th Schedule',
                'desc'      : 'Advance tax on sales to retailers under Finance Act 2026.',
                'has_slabs' : false,
                'rates'     : [
                    { 'desc' : 'Sales to retailers', 'atl' : 0.5, 'non_atl' : 2.5 },
                ],
            },

            '236K' : {
                'label'     : 'Section 236K — Purchase of Immovable Property',
                'short'     : 'Property Purchase',
                'natures'   : [ 'adjustable' ],
                'ref'       : 'Division-XVIII of Part-IV of First Schedule r/w R.1 of 10th Schedule',
                'desc'      : 'Finance Act 2026 replaces tiered property purchase rates with a flat ATL structure and removes Late Filer categories. <strong>Enter FMV or purchase price.</strong>',
                'has_slabs' : false,
                'rates'     : [
                    { 'desc' : 'Purchase of immovable property — flat ATL structure', 'atl' : 1.25, 'non_atl' : 7, 'note' : 'Updated under Finance Act 2026' },
                ],
            },

            '236Y' : {
                'label'     : 'Section 236Y — Remittance Abroad via Cards',
                'short'     : 'Remittance Abroad',
                'natures'   : ['adjustable'],
                'ref'       : 'Division-XXVII of Part-IV r/w R.10(t) of 10th Schedule',
                'desc'      : 'Finance Act 2026 reduces remittance abroad withholding via cards to 0.5% (ATL) / 1% (Non-ATL).',
                'has_slabs' : false,
                'rates'     : [
                    { 'desc' : 'Amount remitted abroad via credit / debit / prepaid card', 'atl' : 0.5, 'non_atl' : 1, 'note' : 'Reduced under Finance Act 2026' },
                ]
            },

            '236Z' : {
                'label'     : 'Section 236Z — Bonus Shares',
                'short'     : 'Bonus Shares',
                'natures'   : ['final'],
                'ref'       : 'Section 236Z r/w R.1 of 10th Schedule',
                'desc'      : 'Tax on bonus shares under Finance Act 2026.',
                'has_slabs' : false,
                'rates'     : bonus_rates
            },

            '18' : {
                'label'     : 'Section 18 — Income from Business',
                'short'     : 'Business Income',
                'natures'   : [ 'adjustable' ],
                'ref'       : 'Division-I, Part-I of First Schedule (Individuals/AOP); 29% flat rate for Companies',
                'desc'      : 'Tax on income from business under Finance Act 2026. <strong>Enter annual net taxable business income.</strong>',
                'has_slabs' : true,
                'slab_type' : 'Business Income',
                'slab_note' : 'Finance Act 2026 — Annual Taxable Business Income Slabs (Individual / AOP)',
                'slabs'     : biz_2027_slabs,
                'rates'     : [
                    { 'desc' : 'Individual / AOP — progressive slab on annual net taxable income (see slabs above)',  'atl' : 'slab', 'non_atl' : 'slab' },
                    { 'desc' : 'Company — flat rate on net taxable income',                                           'atl' : 29,     'non_atl' : 29,    'note' : 'Super tax may apply separately under Section 4C' },
                ],
            },

        },

        'TY2024' : {

            '148' : {
                'label'     : 'Section 148 — Imports',
                'short'     : 'Imports',
                'natures'   : [ 'adjustable', 'final' ],
                'ref'       : 'Part-II of First Schedule r/w R.1 of 10th Schedule',
                'desc'      : 'Tax collected by the Collector of Customs at the time of importing goods into Pakistan. The rate depends on which Part of the 12th Schedule the imported goods fall under. Generally acts as an adjustable advance tax for registered persons and as a final tax for commercial importers in certain categories.',
                'has_slabs' : false,
                'rates'     : import_rates,
            },

            '149' : {
                'label'     : 'Section 149 — Salary',
                'short'     : 'Salary',
                'natures'   : [ 'adjustable' ],
                'ref'       : 'Division-I, Part-I of First Schedule r/w R.10(a) of 10th Schedule',
                'desc'      : 'Every employer is required to deduct income tax from the salary paid to an employee. Tax is calculated on the annual taxable salary using progressive slab rates. <strong>Enter the employee\'s annual taxable salary as the Payment Amount below to compute the exact WHT deduction.</strong> The Non-ATL column applies when the employee is not on the Active Taxpayers List.',
                'has_slabs' : true,
                'slab_type' : 'salary',
                'slab_note' : 'Finance Act 2023 — Annual Taxable Salary Slabs',
                'slabs'     : sal_2024,
                'rates'     : [
                    { 'desc' : 'Annual Taxable Salary — progressive slab (same ATL & Non-ATL rate; see slabs above)', 'atl' : 'slab', 'non_atl' : 'slab' },
                ],
            },

            '150' : {
                'label'   : 'Section 150 — Dividend',
                'short'   : 'Dividend',
                'natures' : [ 'final' ],
                'ref'     : 'Division-I, Part-III of First Schedule r/w R.1 of 10th Schedule',
                'desc'    : 'Tax withheld by a company at the time of distributing dividend to shareholders. Different rates apply for IPPs (pass-through dividend), mutual funds and REITs, dividend from Special Purpose Vehicles, and companies that pay no tax due to exemptions or carried-forward losses.',
                'has_slabs' : false,
                'rates'   : [
                    { 'desc' : '(a) IPPs — dividend is a pass-through item',                             'atl' : 7.5, 'non_atl' : 15  },
                    { 'desc' : '(b) Mutual Funds / REIT and all other cases (not a, c, d)',              'atl' : 15,  'non_atl' : 30  },
                    { 'desc' : '(c) Dividend received by REIT scheme from Special Purpose Vehicle',      'atl' : 0,   'non_atl' : 0   },
                    { 'desc' : '(c) Dividend received by others from SPV (REIT Regulations 2015)',       'atl' : 35,  'non_atl' : 70  },
                    { 'desc' : '(d) Company — no tax payable (exempt income / losses / tax credits)',    'atl' : 25,  'non_atl' : 50  },
                ],
            },

            '151' : {
                'label'   : 'Section 151 — Profit on Debt',
                'short'   : 'Profit on Debt',
                'natures' : [ 'final', 'adjustable' ],
                'ref'     : 'Division-IA & IB, Part-III of First Schedule r/w R.1 of 10th Schedule',
                'desc'    : 'Tax withheld by banking companies, financial institutions, and the Government on profit/yield/interest paid on accounts, term deposits, government securities (T-Bills, PIBs), and Sukuk instruments. Under Finance Act 2023, the general rate is 15% (ATL) / 30% (Non-ATL).',
                'has_slabs' : false,
                'rates'   : [
                    { 'desc' : 'Profit on debt — clauses (a),(b),(c),(d) of sub-section (1)',            'atl' : 15,  'non_atl' : 30  },
                    { 'desc' : 'Sukuk profit — sukuk-holder is a Company',                               'atl' : 25,  'non_atl' : 50  },
                    { 'desc' : 'Sukuk profit — Individual/AOP, return on investment > Rs.1,000,000',     'atl' : 12.5,'non_atl' : 25  },
                    { 'desc' : 'Sukuk profit — Individual/AOP, return on investment ≤ Rs.1,000,000',     'atl' : 10,  'non_atl' : 20  },
                ],
            },

            '152' : {
                'label'   : 'Section 152 — Payments to Non-Residents',
                'short'   : 'Non-Residents',
                'natures' : [ 'final', 'adjustable' ],
                'ref'     : 'Division-II & IV, Part-I & III of First Schedule',
                'desc'    : 'Tax withheld on various payments made to non-resident persons including royalties, fees for technical services, insurance premiums, profit on debt, advertising via foreign media, shipping income, and payments under contracts for goods, services, and Sukuk. Most sub-sections have a fixed rate regardless of ATL status.',
                'has_slabs' : false,
                'rates'   : mergeRows( sec152_base, sec152_ty2024_extra ),
            },

            '153' : {
                'label'   : 'Section 153 — Goods, Services & Contracts',
                'short'   : 'Goods / Services / Contracts',
                'natures' : [ 'adjustable', 'final', 'minimum' ],
                'ref'     : 'Division-III of Part-III of First Schedule r/w R.1 of 10th Schedule',
                'desc'    : 'The primary domestic WHT section. Tax withheld by prescribed persons (companies, AOPs, certain individuals in business) on payments for: (a) supply of goods, (b) provision of services, and (c) execution of contracts. The nature of the tax (adjustable, final, or minimum) is determined by the type of taxpayer and their business status.',
                'has_slabs' : false,
                'rates'   : [
                    { 'desc' : '153(1)(a) — Sale of rice, cotton seed or edible oils',                   'atl' : 1.5, 'non_atl' : 3   },
                    { 'desc' : '153(1)(a) — Sale of goods: Company',                                     'atl' : 5,   'non_atl' : 10  },
                    { 'desc' : '153(1)(a) — Sale of goods: Any other case',                              'atl' : 5.5, 'non_atl' : 11  },
                    { 'desc' : '153(1)(b) — Certain services (specific list in law)',                    'atl' : 4,   'non_atl' : 8   },
                    { 'desc' : '153(1)(b) — Services: Company (not specific)',                           'atl' : 9,   'non_atl' : 18  },
                    { 'desc' : '153(1)(b) — Services: Any other case (not specific)',                    'atl' : 11,  'non_atl' : 22  },
                    { 'desc' : '153(1)(b) — Payments to electronic & print media for advertising',       'atl' : 1.5, 'non_atl' : 3   },
                    { 'desc' : '153(1)(c) — Contracts: Sportsperson',                                    'atl' : 10,  'non_atl' : 20  },
                    { 'desc' : '153(1)(c) — Contracts: Company',                                         'atl' : 7.5, 'non_atl' : 15  },
                    { 'desc' : '153(1)(c) — Contracts: Any other case',                                  'atl' : 8,   'non_atl' : 16  },
                    { 'desc' : '153(2) — Services rendered to exporters / export houses',                'atl' : 1,   'non_atl' : 2   },
                ],
            },

            '154' : {
                'label'   : 'Section 154 — Exports',
                'short'   : 'Exports',
                'natures' : [ 'final', 'minimum' ],
                'ref'     : 'Division-IV of Part-III of First Schedule r/w R.10(c) of 10th Schedule',
                'desc'    : 'Tax collected by authorised dealers (banks) on realisation of foreign exchange proceeds from exports. Applicable on export proceeds remitted to Pakistan. Under Finance Act 2023, the Non-ATL rate is "No Change" (same 1%).',
                'has_slabs' : false,
                'rates'   : [
                    { 'desc' : 'Sub-section (1) — Direct export proceeds',                               'atl' : 1, 'non_atl' : 1, 'note' : 'No change for Non-ATL under Finance Act 2023' },
                    { 'desc' : 'Sub-sections (3), (3A), (3B) & (3C) — Indirect exporters',               'atl' : 1, 'non_atl' : 1, 'note' : 'No change for Non-ATL under Finance Act 2023' },
                ],
            },

            '154A' : {
                'label'   : 'Section 154A — Export of IT Services',
                'short'   : 'Export of IT Services',
                'natures' : [ 'final', 'minimum' ],
                'ref'     : 'Division-IVA of Part-III of First Schedule r/w R.1 of 10th Schedule',
                'desc'    : 'Concessional WHT rate on export proceeds of Computer Software, IT Services and IT-Enabled Services by persons registered with Pakistan Software Export Board (PSEB). This reduced rate of 0.25% is available for Tax Years 2024 through 2026. Any other export of services attracts 1%.',
                'has_slabs' : false,
                'rates'   : [
                    { 'desc' : 'IT/software/IT-Enabled services — PSEB registered (TY2024 to TY2026)',   'atl' : 0.25, 'non_atl' : 0.25, 'note' : 'No change for Non-ATL under Finance Act 2023' },
                    { 'desc' : 'Any other export of services',                                           'atl' : 1,    'non_atl' : 1,    'note' : 'No change for Non-ATL under Finance Act 2023' },
                ],
            },

            '155' : {
                'label'     : 'Section 155 — Rent of Immovable Property',
                'short'     : 'Rent',
                'natures'   : [ 'adjustable', 'final' ],
                'ref'       : 'Division-V of Part-III of First Schedule r/w R.1 of 10th Schedule',
                'desc'      : 'Tax withheld on rent paid for immovable property. Progressive slab rates apply for individual and AOP landlords — <strong>enter the annual gross rent amount</strong> to compute WHT. A flat rate of 15% (ATL) / 30% (Non-ATL) applies when the landlord is a company. Finance Act 2023 applied a 100% increase to prior rates.',
                'has_slabs' : true,
                'slab_type' : 'rent',
                'slab_note' : 'Finance Act 2023 — Annual Gross Rent Slabs (Individuals & AOP)',
                'slabs'     : rent_slabs_2022,
                'rates'     : [
                    { 'desc' : 'Individuals & AOP — progressive slab on annual gross rent (see slabs above)', 'atl' : 'slab', 'non_atl' : 'slab' },
                    { 'desc' : 'Company — flat rate',                                                         'atl' : 15,     'non_atl' : 30     },
                ],
            },

            '156' : {
                'label'   : 'Section 156 — Prizes & Winnings',
                'short'   : 'Prizes & Winnings',
                'natures' : [ 'final' ],
                'ref'     : 'Division-VI of Part-III of First Schedule r/w R.1 of 10th Schedule',
                'desc'    : 'Tax withheld by the paying organisation on prizes from prize bonds, cross-word puzzles, raffles, lotteries, quizzes, and any prize offered in a sale promotion scheme by a company.',
                'has_slabs' : false,
                'rates'   : prizes_rates,
            },

            '156A' : {
                'label'   : 'Section 156A — Sale of Petroleum Products',
                'short'   : 'Petroleum Products',
                'natures' : [ 'final', 'minimum' ],
                'ref'     : 'Division-VIA of Part-III of First Schedule r/w R.1 of 10th Schedule',
                'desc'    : 'Tax collected from petroleum dealers and distributors on their commission or margin on sale of petroleum products. Collected by the oil marketing company at the point of sale.',
                'has_slabs' : false,
                'rates'   : petrol_rates,
            },

            '231AB' : {
                'label'   : 'Section 231AB — Cash Withdrawal (Non-ATL)',
                'short'   : 'Cash Withdrawal',
                'natures' : [ 'adjustable' ],
                'ref'     : 'Section 231AB of the Income Tax Ordinance, 2001',
                'desc'    : 'Advance tax collected by banking companies on cash withdrawals from bank accounts. Applicable ONLY to persons whose names do NOT appear on the Active Taxpayers List (ATL). ATL persons are fully exempt. Under Finance Act 2023, the rate is 0.6% of the withdrawal amount.',
                'has_slabs' : false,
                'rates'   : [
                    { 'desc' : 'Cash withdrawal by Non-ATL person', 'atl' : 0, 'non_atl' : 0.6, 'note' : 'ATL persons: NIL (not applicable). Rate: 0.6% for Non-ATL only.' },
                ],
            },

            '233' : {
                'label'   : 'Section 233 — Brokerage & Commission',
                'short'   : 'Brokerage & Commission',
                'natures' : [ 'adjustable', 'final' ],
                'ref'     : 'Division-II of Part-IV of First Schedule r/w R.1 of 10th Schedule',
                'desc'    : 'Tax withheld on brokerage and commission income. Three rate tiers: advertising agents, life insurance agents earning less than Rs.0.5M per annum, and all other brokers/commission agents.',
                'has_slabs' : false,
                'rates'   : brokerage_rates,
            },

            '236A' : {
                'label'   : 'Section 236A — Sale by Public Auction',
                'short'   : 'Public Auction',
                'natures' : [ 'adjustable' ],
                'ref'     : 'Division-VIII of Part-IV of First Schedule r/w R.1 of 10th Schedule',
                'desc'    : 'Advance tax collected from the purchaser at the time of sale of any property or goods through public auction. A lower rate applies for immovable property and Pakistan Railways auction of train management services.',
                'has_slabs' : false,
                'rates'   : auction_rates,
            },

            '236C' : {
                'label'   : 'Section 236C — Transfer of Immovable Property',
                'short'   : 'Property Transfer',
                'natures' : [ 'adjustable' ],
                'ref'     : 'Division-X of Part-IV of First Schedule r/w R.1 of 10th Schedule',
                'desc'    : 'Advance tax collected by the Registrar / Sub-Registrar at the time of registering transfer (sale deed) of immovable property. Under Finance Act 2023, a flat rate of 3% (ATL) / 6% (Non-ATL) applies on the gross sale consideration. <strong>Enter the gross sale consideration as the Payment Amount.</strong>',
                'has_slabs' : false,
                'rates'   : [
                    { 'desc' : 'Transfer of immovable property — on gross consideration', 'atl' : 3, 'non_atl' : 6 },
                ],
            },

            '236CB' : {
                'label'   : 'Section 236CB — Functions & Gatherings',
                'short'   : 'Functions & Gatherings',
                'natures' : [ 'adjustable' ],
                'ref'     : 'Division-XI of Part-IV of First Schedule r/w R.1 of 10th Schedule',
                'desc'    : 'Advance tax collected by marriage halls, hotels, restaurants, and event management companies on the total bill from a person arranging or holding any function (wedding, party, corporate event, etc.).',
                'has_slabs' : false,
                'rates'   : functions_rates,
            },

            '236G' : {
                'label'   : 'Section 236G — Sales to Distributors / Dealers / Wholesalers',
                'short'   : 'Distributor / Dealer / Wholesaler Sales',
                'natures' : [ 'adjustable' ],
                'ref'     : 'Division-XIV of Part-IV of First Schedule r/w R.1 of 10th Schedule',
                'desc'    : 'Advance tax collected by manufacturers and commercial importers at the time of sale to distributors, dealers, and wholesalers. Lower rate (0.25% ATL) applies for fertilizer if the recipient is on ATL of both Sales Tax and Income Tax.',
                'has_slabs' : false,
                'rates'   : [
                    { 'desc' : 'Fertilizer — recipient on ATL of BOTH Sales Tax and Income Tax', 'atl' : 0.25, 'non_atl' : 0.7  },
                    { 'desc' : 'Other than fertilizer supplies',                                 'atl' : 0.1,  'non_atl' : 0.2  },
                ],
            },

            '236H' : {
                'label'   : 'Section 236H — Sales to Retailers',
                'short'   : 'Retailer Sales',
                'natures' : [ 'adjustable' ],
                'ref'     : 'Division-XV of Part-IV of First Schedule r/w R.1 of 10th Schedule',
                'desc'    : 'Advance tax collected by manufacturers, distributors, dealers, wholesalers, and commercial importers at the time of sale to retailers.',
                'has_slabs' : false,
                'rates'   : [
                    { 'desc' : 'Sales to retailers', 'atl' : 0.5, 'non_atl' : 1 },
                ],
            },

            '236K' : {
                'label'   : 'Section 236K — Purchase of Immovable Property',
                'short'   : 'Property Purchase',
                'natures' : [ 'adjustable' ],
                'ref'     : 'Division-XVIII of Part-IV of First Schedule r/w R.1 of 10th Schedule',
                'desc'    : 'Advance tax collected by the Registrar at the time of registering the purchase of immovable property. Under Finance Act 2023, a flat rate of 3% (ATL) / 10.5% (Non-ATL) applies on the fair market value (FMV). <strong>Enter the FMV or purchase price as the Payment Amount.</strong>',
                'has_slabs' : false,
                'rates'   : [
                    { 'desc' : 'Purchase of immovable property — on fair market value (FMV)', 'atl' : 3, 'non_atl' : 10.5 },
                ],
            },

            '236Y' : {
                'label'   : 'Section 236Y — Remittance Abroad via Cards',
                'short'   : 'Remittance Abroad',
                'natures' : [ 'adjustable' ],
                'ref'     : 'Division-XXVII of Part-IV r/w R.10(t) of 10th Schedule',
                'desc'    : 'Advance tax collected by banks and payment service providers on amounts remitted abroad through credit cards, debit cards, or prepaid cards.',
                'has_slabs' : false,
                'rates'   : remit_rates,
            },

            '236Z' : {
                'label'   : 'Section 236Z — Bonus Shares',
                'short'   : 'Bonus Shares',
                'natures' : [ 'final' ],
                'ref'     : 'Section 236Z r/w R.1 of 10th Schedule',
                'desc'    : 'Tax collected by a company at the time of issuance of bonus shares to shareholders, computed on the day\'s closing market price of the bonus shares.',
                'has_slabs' : false,
                'rates'   : bonus_rates,
            },

            '18' : {
                'label'     : 'Section 18 — Income from Business',
                'short'     : 'Business Income',
                'natures'   : [ 'adjustable' ],
                'ref'       : 'Division-I, Part-I of First Schedule (Individuals/AOP); 29% flat rate for Companies',
                'desc'      : 'Tax on income from business under Finance Act 2023. Individuals and AOPs are taxed on a progressive slab basis (same slabs as TY2024 salary). Companies are taxed at a flat rate. <strong>Enter the annual net taxable business income as the Payment Amount.</strong>',
                'has_slabs' : true,
                'slab_type' : 'Business Income',
                'slab_note' : 'Finance Act 2023 — Annual Taxable Business Income Slabs (Individual / AOP)',
                'slabs'     : biz_2024_slabs,
                'rates'     : [
                    { 'desc' : 'Individual / AOP — progressive slab on annual net taxable income (see slabs above)', 'atl' : 'slab', 'non_atl' : 'slab' },
                    { 'desc' : 'Company — flat rate on net taxable income',                                           'atl' : 29,     'non_atl' : 29,    'note' : 'Super tax may apply separately under Section 4C' },
                ],
            },

        },

        'TY2025' : {

            '148' : {
                'label'   : 'Section 148 — Imports',
                'short'   : 'Imports',
                'natures' : [ 'adjustable', 'final' ],
                'ref'     : 'Part-II of First Schedule r/w R.1 of 10th Schedule',
                'desc'    : 'Import WHT rates are unchanged under Finance Act 2024. All categories remain at the same rates as Finance Act 2023.',
                'has_slabs' : false,
                'rates'   : import_rates,
            },

            '149' : {
                'label'     : 'Section 149 — Salary',
                'short'     : 'Salary',
                'natures'   : [ 'adjustable' ],
                'ref'       : 'Division-I, Part-I of First Schedule r/w R.10(a) of 10th Schedule',
                'desc'      : 'Salary slabs revised under Finance Act 2024. Key changes: 5% rate from Rs.600,001; 15% from Rs.1.2M (wider band); top bracket reached at Rs.4.1M instead of Rs.6M. Additionally, income exceeding Rs.10,000,000 attracts a 9% surcharge under Section 4AB. <strong>Enter the employee\'s annual taxable salary as the Payment Amount.</strong>',
                'has_slabs' : true,
                'slab_type' : 'salary',
                'slab_note' : 'Finance Act 2024 — Annual Taxable Salary Slabs',
                'slabs'     : sal_2025,
                'rates'     : [
                    { 'desc' : 'Annual Taxable Salary — progressive slab (see slabs above)', 'atl' : 'slab', 'non_atl' : 'slab' },
                ],
            },

            '149A' : {
                'label'   : 'Section 149(1A) — Pension Income',
                'short'   : 'Pension',
                'natures' : [ 'adjustable' ],
                'ref'     : 'Division-I of Part-I of First Schedule and Section 4AB',
                'desc'    : 'NEW provision introduced by Finance Act 2024. Pension income up to Rs.10,000,000 is fully exempt. Above Rs.10,000,000: tax at 5% (plus 10% surcharge under Section 4AB) for persons below age 70. Persons continuing employment with former employer use the salary slab rates under Section 149.',
                'has_slabs' : false,
                'rates'   : [
                    { 'desc' : 'Annual pension up to Rs.10,000,000',                          'atl' : 0, 'non_atl' : 0,    'note' : 'Fully exempt'                                     },
                    { 'desc' : 'Annual pension above Rs.10,000,000 (person below age 70)',    'atl' : 5, 'non_atl' : 5,    'note' : 'Plus 10% surcharge under Sec 4AB. On amount exceeding Rs.10M.' },
                ],
            },

            '150' : {
                'label'   : 'Section 150 — Dividend',
                'short'   : 'Dividend',
                'natures' : [ 'final' ],
                'ref'     : 'Division-I, Part-III of First Schedule r/w R.1 of 10th Schedule',
                'desc'    : 'Finance Act 2024 introduced a new clause (ba) for mutual funds with a sub-distinction based on the proportion of income derived from debt securities. Mutual funds deriving 50% or more income from profit on debt are taxed at 25% (ATL) / 50% (Non-ATL). Where less than 50%: 25%/50% applies on the debt portion and 15%/30% on the equity portion.',
                'has_slabs' : false,
                'rates'   : [
                    { 'desc' : '(a) IPPs — dividend is a pass-through item',                             'atl' : 7.5, 'non_atl' : 15  },
                    { 'desc' : '(b) REIT and other cases (not a, ba, c, d)',                             'atl' : 15,  'non_atl' : 30  },
                    { 'desc' : '(ba) Mutual Funds — 50% or more income from profit on debt',             'atl' : 25,  'non_atl' : 50, 'note' : 'Where <50% from debt: 25%/50% on debt portion; 15%/30% on equity portion' },
                    { 'desc' : '(c) REIT scheme dividend from Special Purpose Vehicle',                   'atl' : 0,   'non_atl' : 0   },
                    { 'desc' : '(d) Others — dividend from SPV (REIT Regulations 2015)',                  'atl' : 35,  'non_atl' : 70  },
                    { 'desc' : 'Company — no tax payable (exemption / losses / credits)',                 'atl' : 25,  'non_atl' : 50  },
                ],
            },

            '151' : {
                'label'   : 'Section 151 — Profit on Debt',
                'short'   : 'Profit on Debt',
                'natures' : [ 'final', 'adjustable' ],
                'ref'     : 'Division-IA & IB, Part-III of First Schedule r/w R.1 of 10th Schedule',
                'desc'    : 'Finance Act 2024 raised the WHT rate on banking deposits and government securities from 15% to 20% (ATL) and from 30% to 40% (Non-ATL). This increase targets passive income from savings and government instruments. Sukuk rates remain unchanged.',
                'has_slabs' : false,
                'rates'   : [
                    { 'desc' : 'Banking company / financial institution — account or deposit',            'atl' : 20,  'non_atl' : 40, 'note' : 'Increased from 15%/30% to 20%/40% under Finance Act 2024' },
                    { 'desc' : 'Government securities — paid to any person other than individual',        'atl' : 20,  'non_atl' : 40, 'note' : 'Increased from 15%/30% to 20%/40% under Finance Act 2024' },
                    { 'desc' : 'Other cases — Division-IA (not covered above)',                          'atl' : 15,  'non_atl' : 30  },
                    { 'desc' : 'Sukuk profit — sukuk-holder is a Company',                               'atl' : 25,  'non_atl' : 50  },
                    { 'desc' : 'Sukuk profit — Individual/AOP, return > Rs.1,000,000',                   'atl' : 12.5,'non_atl' : 25  },
                    { 'desc' : 'Sukuk profit — Individual/AOP, return ≤ Rs.1,000,000',                   'atl' : 10,  'non_atl' : 20  },
                ],
            },

            '151A' : {
                'label'   : 'Section 151A — Gain on Debt Securities (NEW)',
                'short'   : 'Gain on Debt Securities',
                'natures' : [ 'final', 'adjustable' ],
                'ref'     : 'Division-IIIAA of Part-III of First Schedule',
                'desc'    : 'NEW section inserted by Finance Act 2024. Tax withheld on capital gain arising from the disposal of certain debt securities (e.g., Treasury Bills, Pakistan Investment Bonds, corporate bonds). <strong>Enter the gross amount of the capital gain as the Payment Amount.</strong>',
                'has_slabs' : false,
                'rates'   : [
                    { 'desc' : 'Capital gain on disposal of certain debt securities', 'atl' : 15, 'non_atl' : 30, 'note' : 'Rate applied on gross amount of capital gain' },
                ],
            },

            '152' : {
                'label'   : 'Section 152 — Payments to Non-Residents',
                'short'   : 'Non-Residents',
                'natures' : [ 'final', 'adjustable' ],
                'ref'     : 'Division-II & IV, Part-I & III of First Schedule',
                'desc'    : 'Finance Act 2024 restructured sub-section 152(2A)(b): IT and IT-enabled services (as defined in Section 2) now have a specific 4%/8% rate, while other services are split into general (8%/16%) and a gross-amount-basis tier (15%/30%). Sports persons\' contract rate increased from 10% to 15%.',
                'has_slabs' : false,
                'rates'   : mergeRows( sec152_base, sec152_ty2526_extra ),
            },

            '153' : {
                'label'   : 'Section 153 — Goods, Services & Contracts',
                'short'   : 'Goods / Services / Contracts',
                'natures' : [ 'adjustable', 'final', 'minimum' ],
                'ref'     : 'Division-III of Part-III of First Schedule r/w R.1 of 10th Schedule',
                'desc'    : 'Finance Act 2024 introduced significant changes: (1) Toll manufacturing added as a distinct sub-category under 153(1)(a) at 9%/18%; (2) IT and IT-enabled services separated at 4%/8%; (3) New sub-section 153(2A) introduces e-commerce WHT; (4) Sports persons\' contract rate raised to 15%.',
                'has_slabs' : false,
                'rates'   : [
                    { 'desc' : '153(1)(a) — Rice, cotton seed or edible oils',                            'atl' : 1.5, 'non_atl' : 3   },
                    { 'desc' : '153(1)(a) — Toll manufacturing: Company',                                 'atl' : 9,   'non_atl' : 18, 'note' : 'NEW category under Finance Act 2024' },
                    { 'desc' : '153(1)(a) — Goods (non-toll): Company',                                   'atl' : 5,   'non_atl' : 10  },
                    { 'desc' : '153(1)(a) — Toll manufacturing: Any other case',                          'atl' : 11,  'non_atl' : 22, 'note' : 'NEW category under Finance Act 2024' },
                    { 'desc' : '153(1)(a) — Goods (non-toll): Any other case',                            'atl' : 5.5, 'non_atl' : 11  },
                    { 'desc' : '153(1)(b) — Certain services (specific list in law)',                     'atl' : 6,   'non_atl' : 12  },
                    { 'desc' : '153(1)(b) — IT & IT-Enabled services (Section 2 definition)',             'atl' : 4,   'non_atl' : 8   },
                    { 'desc' : '153(1)(b) — Other services (not IT) — gross amount basis',                'atl' : 15,  'non_atl' : 30  },
                    { 'desc' : '153(1)(b) — Payments to electronic & print media for advertising',        'atl' : 1.5, 'non_atl' : 3   },
                    { 'desc' : '153(1)(c) — Contracts: Sportsperson',                                     'atl' : 15,  'non_atl' : 30, 'note' : 'Increased from 10% under Finance Act 2024' },
                    { 'desc' : '153(1)(c) — Contracts: Company',                                          'atl' : 7.5, 'non_atl' : 15  },
                    { 'desc' : '153(1)(c) — Contracts: Any other case',                                   'atl' : 8,   'non_atl' : 16  },
                    { 'desc' : '153(2) — Services rendered to exporters / export houses',                 'atl' : 1,   'non_atl' : 2   },
                    { 'desc' : '153(2A) — E-commerce digitally ordered — digital/banking payment',        'atl' : 1,   'non_atl' : 2,  'note' : 'NEW — collected by payment intermediary under Finance Act 2024' },
                    { 'desc' : '153(2A) — E-commerce digitally ordered — cash on delivery (COD)',         'atl' : 2,   'non_atl' : 4,  'note' : 'NEW — collected by courier service under Finance Act 2024'   },
                ],
            },

            '154' : {
                'label'   : 'Section 154 — Exports',
                'short'   : 'Exports',
                'natures' : [ 'final', 'minimum' ],
                'ref'     : 'Division-IV of Part-III of First Schedule r/w R.10(c) of 10th Schedule',
                'desc'    : 'Finance Act 2024 introduced a Non-ATL rate of 2% on export proceeds (previously "No Change"). ATL rate remains 1%.',
                'has_slabs' : false,
                'rates'   : [
                    { 'desc' : 'Sub-section (1) — Direct export proceeds',                               'atl' : 1, 'non_atl' : 2, 'note' : 'Non-ATL rate introduced under Finance Act 2024' },
                    { 'desc' : 'Sub-sections (3), (3A), (3B) & (3C) — Indirect exporters',               'atl' : 1, 'non_atl' : 2  },
                ],
            },

            '154A' : {
                'label'   : 'Section 154A — Export of IT Services',
                'short'   : 'Export of IT Services',
                'natures' : [ 'final', 'minimum' ],
                'ref'     : 'Division-IVA of Part-III of First Schedule r/w R.1 of 10th Schedule',
                'desc'    : 'PSEB-registered IT service exporters continue to benefit from the 0.25% concessional rate. Finance Act 2024 introduced a Non-ATL rate of 0.5%. Concessional rate valid for TY2024 through TY2026.',
                'has_slabs' : false,
                'rates'   : [
                    { 'desc' : 'IT/software/IT-Enabled services — PSEB registered (TY2024–TY2026)',       'atl' : 0.25, 'non_atl' : 0.5, 'note' : 'Non-ATL rate of 0.5% introduced under Finance Act 2024' },
                    { 'desc' : 'Any other export of services',                                            'atl' : 1,    'non_atl' : 2    },
                ],
            },

            '155' : {
                'label'     : 'Section 155 — Rent of Immovable Property',
                'short'     : 'Rent',
                'natures'   : [ 'adjustable', 'final' ],
                'ref'       : 'Division-V of Part-III of First Schedule r/w R.1 of 10th Schedule',
                'desc'      : 'Rent WHT rates are unchanged under Finance Act 2024. Slab rates apply to individual/AOP landlords; flat 15%/30% for company landlords. <strong>Enter the annual gross rent amount for slab computation.</strong>',
                'has_slabs' : true,
                'slab_type' : 'rent',
                'slab_note' : 'Finance Act 2024 — Annual Gross Rent Slabs (Individuals & AOP) — Unchanged',
                'slabs'     : rent_slabs_2022,
                'rates'     : [
                    { 'desc' : 'Individuals & AOP — progressive slab on annual gross rent (see slabs above)', 'atl' : 'slab', 'non_atl' : 'slab' },
                    { 'desc' : 'Company — flat rate',                                                         'atl' : 15,     'non_atl' : 30     },
                ],
            },

            '156'  : {
                'label'     : 'Section 156 — Prizes & Winnings',
                'short'     : 'Prizes & Winnings',
                'natures'   : ['final'],
                'ref'       : 'Division-VI of Part-III of First Schedule r/w R.1 of 10th Schedule',
                'desc'      : 'Tax on prizes and winnings. Rates unchanged under Finance Act 2024.',
                'has_slabs' : false,
                'rates'     : prizes_rates
            },

            '156A' : {
                'label'     : 'Section 156A — Petroleum Products',
                'short'     : 'Petroleum Products',
                'natures'   : ['final','minimum'],
                'ref'       : 'Division-VIA of Part-III of First Schedule r/w R.1 of 10th Schedule',
                'desc'      : 'Tax on petroleum dealer margin. Rates unchanged under Finance Act 2024.',
                'has_slabs' : false,
                'rates'     : petrol_rates
            },

            '231AB' : {
                'label'     : 'Section 231AB — Cash Withdrawal (Non-ATL)',
                'short'     : 'Cash Withdrawal',
                'natures'   : [ 'adjustable' ],
                'ref'       : 'Section 231AB of the Income Tax Ordinance, 2001',
                'desc'      : 'Finance Act 2024 increased the Non-ATL cash withdrawal rate from 0.6% to 0.8%. ATL persons remain fully exempt.',
                'has_slabs' : false,
                'rates'     : [
                    { 'desc' : 'Cash withdrawal by Non-ATL person', 'atl' : 0, 'non_atl' : 0.8, 'note' : 'ATL persons: NIL. Rate increased from 0.6% to 0.8% under Finance Act 2024.' },
                ],
            },

            '233'  : {
                'label'     : 'Section 233 — Brokerage & Commission',
                'short'     : 'Brokerage & Commission',
                'natures'   : ['adjustable','final'],
                'ref'       : 'Division-II of Part-IV of First Schedule r/w R.1 of 10th Schedule',
                'desc'      : 'Brokerage and commission WHT. Rates unchanged under Finance Act 2024.',
                'has_slabs' : false,
                'rates'     : brokerage_rates
            },
            '236A' : {
                'label'     : 'Section 236A — Sale by Public Auction',
                'short'     : 'Public Auction',
                'natures'   : ['adjustable'],
                'ref'       : 'Division-VIII of Part-IV of First Schedule r/w R.1 of 10th Schedule',
                'desc'      : 'Advance tax on public auction. Rates unchanged under Finance Act 2024.',
                'has_slabs' : false,
                'rates'     : auction_rates
            },

            '236C' : {
                'label'     : 'Section 236C — Transfer of Immovable Property',
                'short'     : 'Property Transfer',
                'natures'   : [ 'adjustable' ],
                'ref'       : 'Division-X of Part-IV of First Schedule r/w R.1 & R.1A of 10th Schedule',
                'desc'      : 'Finance Act 2024 replaced the flat 3% rate with tiered rates based on the gross sale consideration. A new "Late Filer" category was introduced at 10% across all slabs. <strong>Enter the gross sale consideration as the Payment Amount.</strong>',
                'has_slabs' : false,
                'rates'     : [
                    { 'desc' : 'Gross consideration ≤ Rs.50,000,000',                   'atl' : 3,   'non_atl' : 6,  'note' : 'Late Filer rate: 10%' },
                    { 'desc' : 'Gross consideration > Rs.50M and ≤ Rs.100,000,000',     'atl' : 3.5, 'non_atl' : 7,  'note' : 'Late Filer rate: 10%' },
                    { 'desc' : 'Gross consideration > Rs.100,000,000',                  'atl' : 4,   'non_atl' : 8,  'note' : 'Late Filer rate: 10%' },
                ],
            },

            '236CB': {
                'label'     : 'Section 236CB — Functions & Gatherings',
                'short'     : 'Functions & Gatherings',
                'natures'   : ['adjustable'],
                'ref'       : 'Division-XI of Part-IV of First Schedule r/w R.1 of 10th Schedule',
                'desc'      : 'Advance tax on functions. Rates unchanged under Finance Act 2024.',
                'has_slabs' : false,
                'rates'     : functions_rates
            },

            '236G' : {
                'label'     : 'Section 236G — Sales to Distributors / Dealers / Wholesalers',
                'short'     : 'Distributor / Dealer / Wholesaler Sales',
                'natures'   : [ 'adjustable' ],
                'ref'       : 'Division-XIV of Part-IV of First Schedule r/w R.1 of 10th Schedule',
                'desc'      : 'Finance Act 2024 increased the Non-ATL rate for non-fertilizer supplies from 0.2% to 2% — a tenfold increase.',
                'has_slabs' : false,
                'rates'     : [
                    { 'desc' : 'Fertilizer — recipient on ATL of BOTH Sales Tax and Income Tax', 'atl' : 0.25, 'non_atl' : 0.7 },
                    { 'desc' : 'Other than fertilizer supplies', 'atl' : 0.1, 'non_atl' : 2, 'note' : 'Non-ATL rate increased from 0.2% to 2% under Finance Act 2024' },
                ],
            },

            '236H' : {
                'label'     : 'Section 236H — Sales to Retailers',
                'short'     : 'Retailer Sales',
                'natures'   : [ 'adjustable' ],
                'ref'       : 'Division-XV of Part-IV of First Schedule r/w R.1 of 10th Schedule',
                'desc'      : 'Finance Act 2024 increased the Non-ATL rate from 1% to 2.5%.',
                'has_slabs' : false,
                'rates'     : [
                    { 'desc' : 'Sales to retailers', 'atl' : 0.5, 'non_atl' : 2.5, 'note' : 'Non-ATL rate increased from 1% to 2.5% under Finance Act 2024' },
                ],
            },

            '236K' : {
                'label'     : 'Section 236K — Purchase of Immovable Property',
                'short'     : 'Property Purchase',
                'natures'   : [ 'adjustable' ],
                'ref'       : 'Division-XVIII of Part-IV of First Schedule r/w R.1 & R.1A of 10th Schedule',
                'desc'      : 'Finance Act 2024 introduced tiered ATL rates (1.5% / 2% / 2.5%) based on fair market value, replacing the flat 3%. A new Late Filer category was also added. <strong>Enter the FMV or purchase price as the Payment Amount.</strong>',
                'has_slabs' : false,
                'rates'     : [
                    { 'desc' : 'FMV ≤ Rs.50,000,000',                   'atl' : 1.5, 'non_atl' : 10.5, 'note' : 'Late Filer: 4.5%' },
                    { 'desc' : 'FMV > Rs.50M and ≤ Rs.100,000,000',     'atl' : 2,   'non_atl' : 14.5, 'note' : 'Late Filer: 5.5%' },
                    { 'desc' : 'FMV > Rs.100,000,000',                   'atl' : 2.5, 'non_atl' : 18.5, 'note' : 'Late Filer: 6.5%' },
                ],
            },

            '236Y' : {
                'label'     : 'Section 236Y — Remittance Abroad via Cards',
                'short'     : 'Remittance Abroad',
                'natures'   : ['adjustable'],
                'ref'       : 'Division-XXVII of Part-IV r/w R.10(t) of 10th Schedule',
                'desc'      : 'Advance tax on remittances abroad. Rates unchanged under Finance Act 2024.',
                'has_slabs' : false,
                'rates'     : remit_rates
            },

            '236Z' : {
                'label'     : 'Section 236Z — Bonus Shares',
                'short'     : 'Bonus Shares',
                'natures'   : ['final'],
                'ref'       : 'Section 236Z r/w R.1 of 10th Schedule',
                'desc'      : 'Tax on bonus shares. Rates unchanged under Finance Act 2024.',
                'has_slabs' : false,
                'rates'     : bonus_rates
            },

            '18' : {
                'label'     : 'Section 18 — Income from Business',
                'short'     : 'Business Income',
                'natures'   : [ 'adjustable' ],
                'ref'       : 'Division-I, Part-I of First Schedule (Individuals/AOP); 29% flat rate for Companies',
                'desc'      : 'Tax on income from business under Finance Act 2024. Individual/AOP progressive slabs revised. Companies taxed at flat rate. <strong>Enter the annual net taxable business income as the Payment Amount.</strong>',
                'has_slabs' : true,
                'slab_type' : 'Business Income',
                'slab_note' : 'Finance Act 2024 — Annual Taxable Business Income Slabs (Individual / AOP)',
                'slabs'     : biz_2025_slabs,
                'rates'     : [
                    { 'desc' : 'Individual / AOP — progressive slab on annual net taxable income (see slabs above)',  'atl' : 'slab', 'non_atl' : 'slab' },
                    { 'desc' : 'Company — flat rate on net taxable income',                                           'atl' : 29,     'non_atl' : 29,    'note' : 'Super tax may apply separately under Section 4C' },
                ],
            },

        },

        'TY2026' : {

            '148' : {
                'label'     :'Section 148 — Imports',
                'short'     :'Imports',
                'natures'   :['adjustable','final'],
                'ref'       :'Part-II of First Schedule r/w R.1 of 10th Schedule',
                'desc'      :'Import WHT rates are unchanged under Finance Act 2025. All categories retain the rates from Finance Act 2024/2023.',
                'has_slabs' :false,
                'rates'     :import_rates
            },

            '149' : {
                'label'     : 'Section 149 — Salary',
                'short'     : 'Salary',
                'natures'   : [ 'adjustable' ],
                'ref'       : 'Division-I, Part-I of First Schedule r/w R.10(a) of 10th Schedule',
                'desc'      : 'Finance Act 2025 revised salary slabs again. Notable changes: entry-level rate reduced from 5% to 1%; second bracket restructured at 11% from Rs.1.2M; top bracket remains 35%. Income exceeding Rs.10,000,000 continues to attract a 9% surcharge under Section 4AB. <strong>Enter the employee\'s annual taxable salary as the Payment Amount.</strong>',
                'has_slabs' : true,
                'slab_type' : 'salary',
                'slab_note' : 'Finance Act 2025 — Annual Taxable Salary Slabs',
                'slabs'     : sal_2026,
                'rates'     : [
                    { 'desc' : 'Annual Taxable Salary — progressive slab (see slabs above)', 'atl' : 'slab', 'non_atl' : 'slab' },
                ],
            },

            '149A' : {
                'label'     : 'Section 149(1A) — Pension Income',
                'short'     : 'Pension',
                'natures'   : [ 'adjustable' ],
                'ref'       : 'Division-I of Part-I of First Schedule and Section 4AB',
                'desc'      : 'Pension provisions continue under Finance Act 2025. Exempt up to Rs.10,000,000. Above Rs.10,000,000: 5% plus 10% surcharge (Section 4AB) for persons below age 70. Persons continuing to work for former employer or its associate are taxed using Section 149 salary slabs.',
                'has_slabs' : false,
                'rates'     : [
                    { 'desc' : 'Annual pension up to Rs.10,000,000',                       'atl' : 0, 'non_atl' : 0, 'note' : 'Fully exempt'                                     },
                    { 'desc' : 'Annual pension above Rs.10,000,000 (person below age 70)', 'atl' : 5, 'non_atl' : 5, 'note' : 'Plus 10% surcharge under Sec 4AB. On amount exceeding Rs.10M.' },
                ],
            },

            '150' : {
                'label'     : 'Section 150 — Dividend',
                'short'     : 'Dividend',
                'natures'   : [ 'final' ],
                'ref'       : 'Division-I, Part-III of First Schedule r/w R.1 of 10th Schedule',
                'desc'      : 'Dividend WHT rates unchanged under Finance Act 2025. The Finance Act 2024 structure (including clause (ba) for mutual funds) is retained in full.',
                'has_slabs' : false,
                'rates'     : [
                    { 'desc' : '(a) IPPs — pass-through dividend',                                      'atl' : 7.5, 'non_atl' : 15  },
                    { 'desc' : '(b) REIT and other cases (not a, ba, c, d)',                            'atl' : 15,  'non_atl' : 30  },
                    { 'desc' : '(ba) Mutual Funds — 50% or more income from profit on debt',            'atl' : 25,  'non_atl' : 50, 'note' : '<50% from debt: 25%/50% on debt portion; 15%/30% on equity portion' },
                    { 'desc' : '(c) REIT scheme dividend from Special Purpose Vehicle',                 'atl' : 0,   'non_atl' : 0   },
                    { 'desc' : '(d) Others — dividend from SPV (REIT Regulations 2015)',                'atl' : 35,  'non_atl' : 70  },
                    { 'desc' : 'Company — no tax payable (exemption / losses / credits)',               'atl' : 25,  'non_atl' : 50  },
                ],
            },

            '151' : {
                'label'     : 'Section 151 — Profit on Debt',
                'short'     : 'Profit on Debt',
                'natures'   : [ 'final', 'adjustable' ],
                'ref'       : 'Division-IA & IB, Part-III of First Schedule r/w R.1 of 10th Schedule',
                'desc'      : 'Profit on debt WHT rates unchanged under Finance Act 2025. The 20%/40% rate on banking deposits and government securities (introduced in Finance Act 2024) is retained. Sukuk rates also unchanged.',
                'has_slabs' : false,
                'rates'     : [
                    { 'desc' : 'Banking company / financial institution — account or deposit',          'atl' : 20,  'non_atl' : 40  },
                    { 'desc' : 'Government securities — paid to any person other than individual',      'atl' : 20,  'non_atl' : 40  },
                    { 'desc' : 'Other cases — Division-IA (not covered above)',                         'atl' : 15,  'non_atl' : 30  },
                    { 'desc' : 'Sukuk profit — sukuk-holder is a Company',                              'atl' : 25,  'non_atl' : 50  },
                    { 'desc' : 'Sukuk profit — Individual/AOP, return > Rs.1,000,000',                  'atl' : 12.5,'non_atl' : 25  },
                    { 'desc' : 'Sukuk profit — Individual/AOP, return ≤ Rs.1,000,000',                  'atl' : 10,  'non_atl' : 20  },
                ],
            },

            '151A' : {
                'label'     : 'Section 151A — Gain on Debt Securities',
                'short'     : 'Gain on Debt Securities',
                'natures'   : [ 'final', 'adjustable' ],
                'ref'       : 'Division-IIIAA of Part-III of First Schedule',
                'desc'      : 'Introduced by Finance Act 2024, continued under Finance Act 2025. WHT on capital gain from disposal of certain debt securities. <strong>Enter the gross capital gain amount as the Payment Amount.</strong>',
                'has_slabs' : false,
                'rates'     : [
                    { 'desc' : 'Capital gain on disposal of certain debt securities', 'atl' : 15, 'non_atl' : 30, 'note' : 'Rate applied on gross amount of capital gain' },
                ],
            },

            '152' : {
                'label'     : 'Section 152 — Payments to Non-Residents',
                'short'     : 'Non-Residents',
                'natures'   : [ 'final', 'adjustable' ],
                'ref'       : 'Division-II & IV, Part-I & III of First Schedule',
                'desc'      : 'Non-resident payment WHT rates unchanged under Finance Act 2025. The Finance Act 2024 structure is retained.',
                'has_slabs' : false,
                'rates'   : mergeRows( sec152_base, sec152_ty2526_extra ),
            },

            '153' : {
                'label'     : 'Section 153 — Goods, Services & Contracts',
                'short'     : 'Goods / Services / Contracts',
                'natures'   : [ 'adjustable', 'final', 'minimum' ],
                'ref'       : 'Division-III of Part-III of First Schedule r/w R.1 of 10th Schedule',
                'desc'      : 'WHT on goods, services, and contracts under Finance Act 2025. The Finance Act 2024 structure — including toll manufacturing, IT service sub-category, and e-commerce WHT under 153(2A) — is retained in full with no rate changes.',
                'has_slabs' : false,
                'rates'     : [
                    { 'desc' : '153(1)(a) — Rice, cotton seed or edible oils',                            'atl' : 1.5, 'non_atl' : 3   },
                    { 'desc' : '153(1)(a) — Toll manufacturing: Company',                                 'atl' : 9,   'non_atl' : 18  },
                    { 'desc' : '153(1)(a) — Goods (non-toll): Company',                                   'atl' : 5,   'non_atl' : 10  },
                    { 'desc' : '153(1)(a) — Toll manufacturing: Any other case',                          'atl' : 11,  'non_atl' : 22  },
                    { 'desc' : '153(1)(a) — Goods (non-toll): Any other case',                            'atl' : 5.5, 'non_atl' : 11  },
                    { 'desc' : '153(1)(b) — Certain services (specific list in law)',                     'atl' : 6,   'non_atl' : 12  },
                    { 'desc' : '153(1)(b) — IT & IT-Enabled services (Section 2 definition)',             'atl' : 4,   'non_atl' : 8   },
                    { 'desc' : '153(1)(b) — Other services (not IT) — gross amount basis',                'atl' : 15,  'non_atl' : 30  },
                    { 'desc' : '153(1)(b) — Payments to electronic & print media for advertising',        'atl' : 1.5, 'non_atl' : 3   },
                    { 'desc' : '153(1)(c) — Contracts: Sportsperson',                                     'atl' : 15,  'non_atl' : 30  },
                    { 'desc' : '153(1)(c) — Contracts: Company',                                          'atl' : 7.5, 'non_atl' : 15  },
                    { 'desc' : '153(1)(c) — Contracts: Any other case',                                   'atl' : 8,   'non_atl' : 16  },
                    { 'desc' : '153(2) — Services rendered to exporters / export houses',                 'atl' : 1,   'non_atl' : 2   },
                    { 'desc' : '153(2A) — E-commerce digitally ordered — digital/banking payment',        'atl' : 1,   'non_atl' : 2   },
                    { 'desc' : '153(2A) — E-commerce digitally ordered — cash on delivery (COD)',         'atl' : 2,   'non_atl' : 4   },
                ],
            },

            '154' : {
                'label'     :'Section 154 — Exports',
                'short'     :'Exports',
                'natures'   :['final','minimum'],
                'ref'       :'Division-IV of Part-III of First Schedule r/w R.10(c) of 10th Schedule',
                'desc'      :'Export WHT rates unchanged under Finance Act 2025.',
                'has_slabs' :false,
                'rates'     :[
                    {'desc' :'Sub-section (1) — Direct export proceeds','atl':1,'non_atl':2},
                    {'desc' :'Sub-sections (3),(3A),(3B),(3C) — Indirect exporters','atl':1,'non_atl':2},
                ]
            },

            '154A':{
                'label'     :'Section 154A — Export of IT Services',
                'short'     :'Export of IT Services',
                'natures'   :['final','minimum'],
                'ref'       :'Division-IVA of Part-III of First Schedule r/w R.1 of 10th Schedule',
                'desc'      :'PSEB-registered IT exporters retain the 0.25% concessional rate under Finance Act 2025. Concessional rate valid through TY2026.',
                'has_slabs' :false,
                'rates':[
                    {'desc' :'IT/software/IT-Enabled — PSEB registered (TY2024–TY2026)','atl':0.25,'non_atl':0.5},
                    {'desc' :'Any other export of services','atl':1,'non_atl':2},
                ]
            },

            '155' : {
                'label'     :'Section 155 — Rent of Immovable Property',
                'short'     :'Rent',
                'natures'   :['adjustable','final'],
                'ref'       :'Division-V of Part-III of First Schedule r/w R.1 of 10th Schedule',
                'desc'      :'Rent WHT under Finance Act 2020 (TY2021). Non-ATL rate is 100% higher. <strong>Enter annual gross rent.</strong>',
                'has_slabs' :true,
                'slab_type' :'rent',
                'slab_note' :'Finance Act 2025 — Annual Gross Rent Slabs (Individuals & AOP)',
                'slabs'     :rent_slabs_2022,
                'rates':[
                    {'desc' :'Individuals & AOP — progressive slab (see above)','atl':'slab','non_atl':'slab'},
                    {'desc' :'Company — flat rate','atl':15,'non_atl':30},
                ]
            },

            '156'  :{
                'label'     :'Section 156 — Prizes & Winnings',
                'short'     :'Prizes & Winnings',
                'natures'   :['final'],
                'ref'       :'Division-VI of Part-III of First Schedule r/w R.1 of 10th Schedule',
                'desc'      :'Tax on prizes and winnings. Rates unchanged under Finance Act 2025.',
                'has_slabs' :false,
                'rates'     :prizes_rates
            },

            '156A' :{
                'label'     :'Section 156A — Petroleum Products',
                'short'     :'Petroleum Products',
                'natures'   :['final','minimum'],
                'ref'       :'Division-VIA of Part-III of First Schedule r/w R.1 of 10th Schedule',
                'desc'      :'Tax on petroleum dealer margin. Rates unchanged under Finance Act 2025.',
                'has_slabs' :false,
                'rates'     :petrol_rates
            },

            '231AB' : {
                'label'     :'Section 231AB — Cash Withdrawal (Non-ATL)',
                'short'     :'Cash Withdrawal',
                'natures'   :['adjustable'],
                'ref'       :'Section 231AB of the Income Tax Ordinance, 2001',
                'desc'      :'Finance Act 2025 retains the 0.8% rate introduced by Finance Act 2024. ATL persons remain fully exempt.',
                'has_slabs' :false,
                'rates'     :[
                    {'desc' :'Cash withdrawal by Non-ATL person','atl':0,'non_atl':0.8,'note':'ATL persons: NIL. Non-ATL only.'},
                ]
            },

            '233'  :{
                'label'     :'Section 233 — Brokerage & Commission',
                'short'     :'Brokerage & Commission',
                'natures'   :['adjustable','final'],
                'ref'       :'Division-II of Part-IV of First Schedule r/w R.1 of 10th Schedule',
                'desc'      :'Brokerage and commission WHT. Rates unchanged under Finance Act 2025.',
                'has_slabs' :false,
                'rates'     :brokerage_rates
            },

            '236A' :{
                'label'     :'Section 236A — Sale by Public Auction',
                'short'     :'Public Auction',
                'natures'   :['adjustable'],
                'ref'       :'Division-VIII of Part-IV of First Schedule r/w R.1 of 10th Schedule',
                'desc'      :'Advance tax on public auction. Rates unchanged under Finance Act 2025.',
                'has_slabs' :false,
                'rates'     :auction_rates
            },

            '236C' : {
                'label'     : 'Section 236C — Transfer of Immovable Property',
                'short'     : 'Property Transfer',
                'natures'   : [ 'adjustable' ],
                'ref'       : 'Division-X of Part-IV of First Schedule r/w R.1 & R.1A of 10th Schedule',
                'desc'      : 'Finance Act 2025 raised the tiered ATL rates (4.5%, 5%, 5.5%) and unified the Non-ATL rate at 11.5% across all slabs. Late Filer rates also revised upward. <strong>Enter the gross sale consideration as the Payment Amount.</strong>',
                'has_slabs' : false,
                'rates'     : [
                    { 'desc' : 'Gross consideration ≤ Rs.50,000,000',                   'atl' : 4.5, 'non_atl' : 11.5, 'note' : 'Late Filer rate: 7.5%'  },
                    { 'desc' : 'Gross consideration > Rs.50M and ≤ Rs.100,000,000',     'atl' : 5,   'non_atl' : 11.5, 'note' : 'Late Filer rate: 8.5%'  },
                    { 'desc' : 'Gross consideration > Rs.100,000,000',                  'atl' : 5.5, 'non_atl' : 11.5, 'note' : 'Late Filer rate: 9.5%'  },
                ],
            },

            '236CB':{
                'label'     :'Section 236CB — Functions & Gatherings',
                'short'     :'Functions & Gatherings',
                'natures'   :['adjustable'],
                'ref'       :'Division-XI of Part-IV of First Schedule r/w R.1 of 10th Schedule',
                'desc'      :'Advance tax on functions. Rates unchanged under Finance Act 2025.',
                'has_slabs' :false,
                'rates'     :functions_rates
            },

            '236G' :{
                'label'     :'Section 236G — Sales to Distributors / Dealers / Wholesalers',
                'short'     :'Distributor / Dealer / Wholesaler Sales',
                'natures'   :['adjustable'],
                'ref'       :'Division-XIV of Part-IV of First Schedule r/w R.1 of 10th Schedule',
                'desc'      :'Finance Act 2025 retains the rates from Finance Act 2024.',
                'has_slabs' :false,
                'rates'     :[
                    {'desc' :'Fertilizer — recipient on ATL of BOTH Sales Tax and Income Tax','atl':0.25,'non_atl':0.7},
                    {'desc' :'Other than fertilizer supplies','atl':0.1,'non_atl':2},
                ]
            },

            '236H' :{
                'label'     :'Section 236H — Sales to Retailers',
                'short'     :'Retailer Sales',
                'natures'   :['adjustable'],
                'ref'       :'Division-XV of Part-IV of First Schedule r/w R.1 of 10th Schedule',
                'desc'      :'Finance Act 2025 retains the Non-ATL rate of 2.5%.',
                'has_slabs' :false,
                'rates'     :[
                    {'desc' :'Sales to retailers','atl':0.5,'non_atl':2.5},
                ]
            },

            '236K' : {
                'label'     : 'Section 236K — Purchase of Immovable Property',
                'short'     : 'Property Purchase',
                'natures'   : [ 'adjustable' ],
                'ref'       : 'Division-XVIII of Part-IV of First Schedule r/w R.1 & R.1A of 10th Schedule',
                'desc'      : 'Finance Act 2025 retains the Finance Act 2024 tiered ATL rates (1.5%, 2%, 2.5%) and Non-ATL / Late Filer rates. <strong>Enter the FMV or purchase price as the Payment Amount.</strong>',
                'has_slabs' : false,
                'rates'     : [
                    { 'desc' : 'FMV ≤ Rs.50,000,000',                  'atl' : 1.5, 'non_atl' : 10.5, 'note' : 'Late Filer: 4.5%' },
                    { 'desc' : 'FMV > Rs.50M and ≤ Rs.100,000,000',    'atl' : 2,   'non_atl' : 14.5, 'note' : 'Late Filer: 5.5%' },
                    { 'desc' : 'FMV > Rs.100,000,000',                 'atl' : 2.5, 'non_atl' : 18.5, 'note' : 'Late Filer: 6.5%' },
                ],
            },

            '236Y' :{
                'label'     :'Section 236Y — Remittance Abroad via Cards',
                'short'     :'Remittance Abroad',
                'natures'   :['adjustable'],
                'ref'       :'Division-XXVII of Part-IV r/w R.10(t) of 10th Schedule',
                'desc'      :'Advance tax on remittances abroad. Rates unchanged under Finance Act 2025.',
                'has_slabs' :false,
                'rates'     :remit_rates
            },

            '236Z' :{
                'label'     :'Section 236Z — Bonus Shares',
                'short'     :'Bonus Shares',
                'natures'   :['final'],
                'ref'       :'Section 236Z r/w R.1 of 10th Schedule',
                'desc'      :'Tax on bonus shares. Rates unchanged under Finance Act 2025.',
                'has_slabs' :false,
                'rates'     :bonus_rates
            },

            '18' : {
                'label'     : 'Section 18 — Income from Business',
                'short'     : 'Business Income',
                'natures'   : [ 'adjustable' ],
                'ref'       : 'Division-I, Part-I of First Schedule (Individuals/AOP); 29% flat rate for Companies',
                'desc'      : 'Tax on income from business under Finance Act 2025. Individual/AOP progressive slabs revised (lower entry rates). Companies taxed at flat rate. <strong>Enter the annual net taxable business income as the Payment Amount.</strong>',
                'has_slabs' : true,
                'slab_type' : 'Business Income',
                'slab_note' : 'Finance Act 2025 — Annual Taxable Business Income Slabs (Individual / AOP)',
                'slabs'     : biz_2026_slabs,
                'rates'     : [
                    { 'desc' : 'Individual / AOP — progressive slab on annual net taxable income (see slabs above)', 'atl' : 'slab', 'non_atl' : 'slab' },
                    { 'desc' : 'Company — flat rate on net taxable income',                                           'atl' : 29,     'non_atl' : 29,    'note' : 'Super tax may apply separately under Section 4C' },
                ],
            },

        },

        'TY2023' : {

            '18' : {
                'label'     : 'Section 18 — Income from Business',
                'short'     : 'Business Income',
                'natures'   : [ 'adjustable' ],
                'ref'       : 'Division-I, Part-I of First Schedule',
                'desc'      : 'Tax on income from business under Finance Act 2022. Individual/AOP slabs same as salary. Company flat rate is 29%. <strong>Enter the annual net taxable business income.</strong>',
                'has_slabs' : true,
                'slab_type' : 'Business Income',
                'slab_note' : 'Finance Act 2022 — Annual Taxable Business Income Slabs (Individual / AOP)',
                'slabs'     : biz_2023_slabs,
                'rates'     : [
                    { 'desc' : 'Individual / AOP — progressive slab (see slabs above)', 'atl' : 'slab', 'non_atl' : 'slab' },
                    { 'desc' : 'Company — flat rate',                                    'atl' : 29,     'non_atl' : 29    },
                ],
            },

            '148' : {
                'label'     :'Section 148 — Imports',
                'short'     :'Imports',
                'natures'   :['adjustable','final'],
                'ref'       :'Part-II of First Schedule r/w R.1 of 10th Schedule',
                'desc'      :'Import WHT rates as per Finance Act 2022. Commercial importer rate at 3.5% (ATL) / 7% (Non-ATL).',
                'has_slabs' :false,
                'rates'     :import_rates
            },

            '149' : {
                'label'     : 'Section 149 — Salary',
                'short'     : 'Salary',
                'natures'   : [ 'adjustable' ],
                'ref'       : 'Division-I, Part-I of First Schedule r/w R.10(a) of 10th Schedule',
                'desc'      : 'Salary WHT as per Finance Act 2022. Revised slabs introduced: entry threshold at Rs.600,000 tax-free; top rate 35% above Rs.12,000,000. No change for Non-ATL persons. <strong>Enter the employee\'s annual taxable salary.</strong>',
                'has_slabs' : true,
                'slab_type' : 'salary',
                'slab_note' : 'Finance Act 2022 — Annual Taxable Salary Slabs',
                'slabs'     : sal_2023,
                'rates'     : [
                    { 'desc' : 'Annual Taxable Salary — progressive slab (see slabs above)', 'atl' : 'slab', 'non_atl' : 'slab' },
                ],
            },

            '150' : {
                'label'     :'Section 150 — Dividend',
                'short'     :'Dividend',
                'natures'   :['final'],
                'ref'       :'Division-I, Part-III of First Schedule r/w R.1 of 10th Schedule',
                'desc'      :'Dividend WHT rates under Finance Act 2022.',
                'has_slabs' :false,
                'rates'     :[
                    { 'desc' : '(a) IPPs — pass-through dividend',              'atl' : 7.5, 'non_atl' : 15 },
                    { 'desc' : '(b) Mutual funds, REIT and other cases',        'atl' : 15,  'non_atl' : 30 },
                    { 'desc' : '(c) REIT scheme from Special Purpose Vehicle',  'atl' : 0,   'non_atl' : 0  },
                    { 'desc' : '(d) Others from Special Purpose Vehicle',       'atl' : 35,  'non_atl' : 70 },
                    { 'desc' : 'Company — no tax payable (exemptions/losses)',  'atl' : 25,  'non_atl' : 50 },
                ]
            },

            '151' : {
                'label'     :'Section 151 — Profit on Debt',
                'short'     :'Profit on Debt',
                'natures'   :['final','adjustable'],
                'ref'       :'Division-IA & IB, Part-III of First Schedule',
                'desc'      :'Profit on debt WHT rates under Finance Act 2022.',
                'has_slabs' :false,
                'rates':[
                    { 'desc' : 'General profit on debt — clauses (a),(b),(c),(d)', 'atl' : 15,  'non_atl' : 30 },
                    { 'desc' : 'Company (profit on debt)',                          'atl' : 25,  'non_atl' : 50 },
                    { 'desc' : 'Sukuk by SPV — Company',                           'atl' : 25,  'non_atl' : null, 'note' : 'No change for Non-ATL' },
                    { 'desc' : 'Sukuk by SPV — Individual/AOP > Rs.1M',           'atl' : 12.5,'non_atl' : null  },
                    { 'desc' : 'Sukuk by SPV — Individual/AOP ≤ Rs.1M',           'atl' : 10,  'non_atl' : null  },
                ]
            },

            '152' : {
                'label'     :'Section 152 — Payments to Non-Residents',
                'short'     :'Non-Residents',
                'natures'   :['final','adjustable'],
                'ref'       :'Division-II & IV, Part-I & III of First Schedule',
                'desc'      :'Non-resident WHT rates under Finance Act 2022.',
                'has_slabs' :false,
                'rates':[
                    { 'desc' : 'Sub-section (1) — General',                       'atl' : 15,  'non_atl' : null, 'note' : 'No change for Non-ATL' },
                    { 'desc' : 'Sub-section (1A) — Royalty/fee technical',        'atl' : 7,   'non_atl' : null  },
                    { 'desc' : 'Sub-section (1AA) — Insurance/re-insurance',      'atl' : 5,   'non_atl' : null  },
                    { 'desc' : 'Sub-section (1AAA) — Advertisement foreign media','atl' : 10,  'non_atl' : null  },
                    { 'desc' : 'Sub-section (1BA) — Foreign TV commercial',       'atl' : 20,  'non_atl' : null  },
                    { 'desc' : 'Sub-section (1C) — Digital services offshore',    'atl' : 10,  'non_atl' : null  },
                    { 'desc' : 'Sub-section (1D) — Capital gain (SCRA)',          'atl' : 10,  'non_atl' : null  },
                    { 'desc' : 'Sub-section (1DA) — Capital gain (FCVA/NRVA)',    'atl' : 10,  'non_atl' : null  },
                    { 'desc' : 'Sub-section (1DB-a) — Sukuk: Company',            'atl' : 25,  'non_atl' : null  },
                    { 'desc' : 'Sub-section (1DB-b) — Sukuk: Ind/AOP > Rs.1M',    'atl' : 12.5,'non_atl' : null  },
                    { 'desc' : 'Sub-section (1DB-c) — Sukuk: Ind/AOP ≤ Rs.1M',    'atl' : 10,  'non_atl' : null  },
                    { 'desc' : '152(2A)(a) — Sale of goods: Company',             'atl' : 4,   'non_atl' : 8    },
                    { 'desc' : '152(2A)(a) — Sale of goods: Other than Company',  'atl' : 4.5, 'non_atl' : 9    },
                    { 'desc' : '152(2A)(b) — Rendering of certain services',      'atl' : 3,   'non_atl' : 6    },
                    { 'desc' : '152(2A)(b) — Services: Company',                  'atl' : 8,   'non_atl' : 16   },
                    { 'desc' : '152(2A)(b) — Services: Other than Company',       'atl' : 10,  'non_atl' : 20   },
                    { 'desc' : '152(2A)(c) — Contracts: Sports persons',          'atl' : 10,  'non_atl' : 20   },
                    { 'desc' : '152(2A)(c) — Contracts: Other than sports',       'atl' : 7,   'non_atl' : 14   },
                ]
            },

            '153' : {
                'label'     :'Section 153 — Goods, Services & Contracts',
                'short'     :'Goods / Services / Contracts',
                'natures'   :['adjustable','final','minimum'],
                'ref'       :'Division-III of Part-III of First Schedule r/w R.1 of 10th Schedule',
                'desc'      :'WHT on goods, services and contracts under Finance Act 2022.',
                'has_slabs' :false,
                'rates':[
                    { 'desc' : '153(1)(a) — Rice, cotton seed or edible oils',                     'atl' : 1.5, 'non_atl' : 3   },
                    { 'desc' : '153(1)(a) — Sale of goods: Company',                               'atl' : 4,   'non_atl' : 8   },
                    { 'desc' : '153(1)(a) — Sale of goods: Any other case',                        'atl' : 4.5, 'non_atl' : 9   },
                    { 'desc' : '153(1)(b) — Certain services (specific list)',                      'atl' : 3,   'non_atl' : 6   },
                    { 'desc' : '153(1)(b) — Other services: Company',                              'atl' : 8,   'non_atl' : 16  },
                    { 'desc' : '153(1)(b) — Other services: Any other case',                       'atl' : 10,  'non_atl' : 20  },
                    { 'desc' : '153(1)(b) — Payments to electronic & print media (advertising)',   'atl' : 1.5, 'non_atl' : 3   },
                    { 'desc' : '153(1)(c) — Contracts: Sports person',                             'atl' : 10,  'non_atl' : 20  },
                    { 'desc' : '153(1)(c) — Contracts: Company',                                   'atl' : 6.5, 'non_atl' : 13  },
                    { 'desc' : '153(1)(c) — Contracts: Any other case',                            'atl' : 7,   'non_atl' : 14  },
                    { 'desc' : '153(2) — Services to exporters/export houses',                     'atl' : 1,   'non_atl' : 2   },
                ]
            },

            '154' : {
                'label'     :'Section 154 — Exports',
                'short'     :'Exports',
                'natures'   :['final'],
                'ref'       :'Division-IV of Part-III of First Schedule',
                'desc'      :'Export WHT rates under Finance Act 2022.',
                'has_slabs' :false,
                'rates'     :[
                    {'desc' :'Sub-section (1) — Direct export proceeds','atl':1,'non_atl':null,'note':'No change for Non-ATL'},
                    {'desc' :'Sub-sections (3),(3A),(3B),(3C)','atl':1,'non_atl':null,'note':'No change for Non-ATL'},
                ]
            },

            '154A' : {
                'label'     :'Section 154A — Export of IT Services',
                'short'     :'Export of IT Services',
                'natures'   :['final'],
                'ref'       :'Division-IVA of Part-III of First Schedule',
                'desc'      :'WHT on export of IT/IT-enabled services under Finance Act 2022.',
                'has_slabs' :false,
                'rates'     :[
                    {'desc' :'IT/software/IT-Enabled services — PSEB registered','atl':0.25,'non_atl':null,'note':'No change for Non-ATL'},
                    {'desc' :'Any other export of services','atl':1,'non_atl':null,'note':'No change for Non-ATL'},
                ]
            },

            '155' : {
                'label'     :'Section 155 — Rent of Immovable Property',
                'short'     :'Rent',
                'natures'   :['adjustable','final'],
                'ref'       :'Division-V of Part-III of First Schedule r/w R.1 of 10th Schedule',
                'desc'      :'Rent WHT under Finance Act 2020 (TY2021). Non-ATL rate is 100% higher. <strong>Enter annual gross rent.</strong>','has_slabs':true,'slab_type':'rent','slab_note':'Finance Act 2024 — Annual Gross Rent Slabs (Individuals & AOP)',
                'slabs'     :rent_slabs_2022,
                'rates'     :[
                    {'desc' :'Individuals & AOP — progressive slab (see above)','atl':'slab','non_atl':'slab'},
                    {'desc' :'Company — flat rate','atl':15,'non_atl':30},
                ]
            },

            '156'  : {
                'label'     :'Section 156 — Prizes & Winnings',
                'short'     :'Prizes & Winnings',
                'natures'   :['final'],
                'ref'       :'Division-VI of Part-III of First Schedule',
                'desc'      :'Tax on prizes and winnings under Finance Act 2022.',
                'has_slabs' :false,
                'rates'     :prizes_rates
            },

            '156A' : {
                'label'     :'Section 156A — Petroleum Products',
                'short'     :'Petroleum Products',
                'natures'   :['final','minimum'],
                'ref'       :'Division-VIA of Part-III of First Schedule',
                'desc'      :'Tax on petroleum dealer margin. Rates unchanged.',
                'has_slabs' :false,
                'rates'     :petrol_rates
            },

            '233'  : {
                'label'     :'Section 233 — Brokerage & Commission',
                'short'     :'Brokerage & Commission',
                'natures'   :['adjustable'],
                'ref'       :'Division-II of Part-IV of First Schedule',
                'desc'      :'Brokerage and commission WHT under Finance Act 2022.',
                'has_slabs' :false,
                'rates'     :brokerage_rates
            },

            '236A' : {
                'label'     :'Section 236A — Sale by Public Auction',
                'short'     :'Public Auction',
                'natures'   :['adjustable'],
                'ref'       :'Division-VIII of Part-IV of First Schedule',
                'desc'      :'Advance tax on public auction under Finance Act 2022.',
                'has_slabs' :false,
                'rates'     :auction_rates
            },

            '236C' : {
                'label'     :'Section 236C — Transfer of Immovable Property',
                'short'     :'Property Transfer',
                'natures'   :['adjustable'],
                'ref'       :'Division-X of Part-IV of First Schedule r/w R.1 of 10th Schedule',
                'desc'      :'Advance tax on transfer of immovable property under Finance Act 2022.',
                'has_slabs' :false,
                'rates'     :[
                    {'desc' :'Gross consideration received','atl':2,'non_atl':4},
                ]
            },

            '236G' : {
                'label'     :'Section 236G — Sales to Distributors/Dealers/Wholesalers',
                'short'     :'Distributor/Dealer/Wholesaler',
                'natures'   :['adjustable'],
                'ref'       :'Division-XIV of Part-IV of First Schedule',
                'desc'      :'Advance tax on sales to distributors under Finance Act 2022.',
                'has_slabs' :false,
                'rates'     :[
                    {'desc' :'Fertilizer — recipient on ATL (Both Sales Tax & Income Tax)','atl':0.25,'non_atl':0.7},
                    {'desc' :'Other than fertilizer supplies','atl':0.1,'non_atl':0.2},
                ]
            },

            '236H' : {
                'label'     :'Section 236H — Sales to Retailers',
                'short'     :'Retailer Sales',
                'natures'   :['adjustable'],
                'ref'       :'Division-XV of Part-IV of First Schedule',
                'desc'      :'Advance tax on sales to retailers under Finance Act 2022.',
                'has_slabs' :false,
                'rates'     :[
                    {'desc' :'Sales to retailers','atl':0.5,'non_atl':1},
                ]
            },

            '236K' : {
                'label'     :'Section 236K — Purchase of Immovable Property',
                'short'     :'Property Purchase',
                'natures'   :['adjustable'],
                'ref'       :'Division-XVIII of Part-IV of First Schedule',
                'desc'      :'Advance tax on purchase of immovable property under Finance Act 2022.',
                'has_slabs' :false,
                'rates'     :[
                    {'desc' :'Purchase of immovable property','atl':2,'non_atl':7},
                ]
            },

            '236Y' : {
                'label'     :'Section 236Y — Remittance Abroad via Cards',
                'short'     :'Remittance Abroad',
                'natures'   :['adjustable'],
                'ref'       :'Division-XXIII of Part-IV of First Schedule',
                'desc'      :'Advance tax on amounts remitted abroad via credit/debit/prepaid cards under Finance Act 2022.',
                'has_slabs' :false,
                'rates'     :[
                    {'desc' :'Amount remitted abroad via credit/debit/prepaid card','atl':1,'non_atl':2},
                ]
            },

        },

        'TY2022' : {

            '18' : {
                'label'     : 'Section 18 — Income from Business',
                'short'     : 'Business Income',
                'natures'   : [ 'adjustable' ],
                'ref'       : 'Division-I, Part-I of First Schedule',
                'desc'      : 'Tax on income from business under Finance Act 2022. Individual/AOP slabs same as salary. Company flat rate is 29%. <strong>Enter the annual net taxable business income.</strong>',
                'has_slabs' : true,
                'slab_type' : 'Business Income',
                'slab_note' : 'Finance Act 2022 — Annual Taxable Business Income Slabs (Individual / AOP)',
                'slabs'     : biz_2022_slabs,
                'rates'     : [
                    { 'desc' : 'Individual / AOP — progressive slab (see slabs above)', 'atl' : 'slab', 'non_atl' : 'slab' },
                    { 'desc' : 'Company — flat rate',                                    'atl' : 29,     'non_atl' : 29    },
                ],
            },

            '148' : {
                'label'     :'Section 148 — Imports',
                'short'     :'Imports',
                'natures'   :['adjustable','final'],
                'ref'       :'Part-II of First Schedule r/w R.1 of 10th Schedule',
                'desc'      :'Import WHT rates as per Finance Act 2022 (updated to June 30, 2022). Rates same as TY2023.',
                'has_slabs' :false,
                'rates'     :import_rates
            },

            '149' : {
                'label'     : 'Section 149 — Salary',
                'short'     : 'Salary',
                'natures'   : [ 'adjustable' ],
                'ref'       : 'Division-I, Part-I of First Schedule r/w R.10(a) of 10th Schedule',
                'desc'      : 'Salary WHT as per Finance Act 2022 (updated to June 30, 2022). Tax-free threshold Rs.600,000; top slab 35% above Rs.12,000,000. No change for Non-ATL. <strong>Enter the employee\'s annual taxable salary.</strong>',
                'has_slabs' : true,
                'slab_type' : 'salary',
                'slab_note' : 'Finance Act 2022 — Annual Taxable Salary Slabs',
                'slabs'     : sal_2022,
                'rates'     : [
                    { 'desc' : 'Annual Taxable Salary — progressive slab (see slabs above)', 'atl' : 'slab', 'non_atl' : 'slab' },
                ],
            },

            '150' : {
                'label'     :'Section 150 — Dividend',
                'short'     :'Dividend',
                'natures'   :['final'],
                'ref'       :'Division-I, Part-III of First Schedule',
                'desc'      :'Dividend WHT under Finance Act 2022.',
                'has_slabs' :false,
                'rates'     :[
                    { 'desc' : '(a) IPPs — pass-through dividend',              'atl' : 7.5, 'non_atl' : 15 },
                    { 'desc' : '(b) Mutual funds, REIT and other cases',        'atl' : 15,  'non_atl' : 30 },
                    { 'desc' : '(c) REIT scheme from Special Purpose Vehicle',  'atl' : 0,   'non_atl' : 0  },
                    { 'desc' : '(d) Others from Special Purpose Vehicle',       'atl' : 35,  'non_atl' : 70 },
                    { 'desc' : 'Company — no tax payable (exemptions/losses)',  'atl' : 25,  'non_atl' : 50 },
                ]
            },

            '151' : {
                'label':'Section 151 — Profit on Debt',
                'short':'Profit on Debt',
                'natures':['final','adjustable'],
                'ref':'Division-IA & IB, Part-III of First Schedule',
                'desc':'Profit on debt WHT under Finance Act 2022.',
                'has_slabs':false,
                'rates':[
                    { 'desc' : 'General profit on debt — clauses (a),(b),(c),(d)', 'atl' : 15,  'non_atl' : 30 },
                    { 'desc' : 'Company (profit on debt)',                          'atl' : 25,  'non_atl' : 50 },
                    { 'desc' : 'Sukuk by SPV — Individual/AOP > Rs.1M',           'atl' : 12.5,'non_atl' : 25 },
                    { 'desc' : 'Sukuk by SPV — Individual/AOP ≤ Rs.1M',           'atl' : 10,  'non_atl' : 20 },
                ]
            },

            '152' : {
                'label'     :'Section 152 — Payments to Non-Residents',
                'short'     :'Non-Residents',
                'natures'   :['final','adjustable'],
                'ref'       :'Division-II & IV, Part-I & III of First Schedule',
                'desc'      :'Non-resident WHT under Finance Act 2022.',
                'has_slabs' :false,
                'rates':[
                    { 'desc' : 'Sub-section (1) — General',                       'atl' : 15,  'non_atl' : null, 'note' : 'No change for Non-ATL' },
                    { 'desc' : 'Sub-section (1A) — Royalty/fee technical',        'atl' : 7,   'non_atl' : null  },
                    { 'desc' : 'Sub-section (1AA) — Insurance/re-insurance',      'atl' : 5,   'non_atl' : null  },
                    { 'desc' : 'Sub-section (1AAA) — Advertisement foreign media','atl' : 10,  'non_atl' : null  },
                    { 'desc' : 'Sub-section (1BA) — Foreign TV commercial',       'atl' : 20,  'non_atl' : null  },
                    { 'desc' : 'Sub-section (1C) — Digital services offshore',    'atl' : 10,  'non_atl' : null  },
                    { 'desc' : 'Sub-section (1D) — Capital gain (SCRA)',          'atl' : 10,  'non_atl' : null  },
                    { 'desc' : 'Sub-section (1DA) — Capital gain (FCVA/NRVA)',    'atl' : 10,  'non_atl' : null  },
                    { 'desc' : 'Sub-section (1DB-a) — Sukuk: Company',            'atl' : 25,  'non_atl' : null  },
                    { 'desc' : 'Sub-section (1DB-b) — Sukuk: Ind/AOP > Rs.1M',   'atl' : 12.5,'non_atl' : null  },
                    { 'desc' : 'Sub-section (1DB-c) — Sukuk: Ind/AOP ≤ Rs.1M',   'atl' : 10,  'non_atl' : null  },
                    { 'desc' : '152(2A)(a) — Sale of goods: Company',             'atl' : 4,   'non_atl' : 8    },
                    { 'desc' : '152(2A)(a) — Sale of goods: Other than Company',  'atl' : 4.5, 'non_atl' : 9    },
                    { 'desc' : '152(2A)(b) — Rendering of certain services',      'atl' : 3,   'non_atl' : 6    },
                    { 'desc' : '152(2A)(b) — Services: Company',                  'atl' : 8,   'non_atl' : 16   },
                    { 'desc' : '152(2A)(b) — Services: Other than Company',       'atl' : 10,  'non_atl' : 20   },
                    { 'desc' : '152(2A)(c) — Contracts: Sports persons',          'atl' : 10,  'non_atl' : 20   },
                    { 'desc' : '152(2A)(c) — Contracts: Other than sports',       'atl' : 7,   'non_atl' : 14   },
                ]
            },

            '153' : {
                'label'     :'Section 153 — Goods, Services & Contracts',
                'short'     :'Goods / Services / Contracts',
                'natures'   :['adjustable','final','minimum'],
                'ref'       :'Division-III of Part-III of First Schedule',
                'desc'      :'WHT on goods, services and contracts under Finance Act 2022.',
                'has_slabs' :false,
                'rates':[
                    { 'desc' : '153(1)(a) — Rice, cotton seed or edible oils',                     'atl' : 1.5, 'non_atl' : 3   },
                    { 'desc' : '153(1)(a) — Sale of goods: Company',                               'atl' : 4,   'non_atl' : 8   },
                    { 'desc' : '153(1)(a) — Sale of goods: Any other case',                        'atl' : 4.5, 'non_atl' : 9   },
                    { 'desc' : '153(1)(b) — Certain services (specific list)',                      'atl' : 3,   'non_atl' : 6   },
                    { 'desc' : '153(1)(b) — Other services: Company',                              'atl' : 8,   'non_atl' : 16  },
                    { 'desc' : '153(1)(b) — Other services: Any other case',                       'atl' : 10,  'non_atl' : 20  },
                    { 'desc' : '153(1)(b) — Payments to electronic & print media (advertising)',   'atl' : 1.5, 'non_atl' : 3   },
                    { 'desc' : '153(1)(c) — Contracts: Sports person',                             'atl' : 10,  'non_atl' : 20  },
                    { 'desc' : '153(1)(c) — Contracts: Company',                                   'atl' : 6.5, 'non_atl' : 13  },
                    { 'desc' : '153(1)(c) — Contracts: Any other case',                            'atl' : 7,   'non_atl' : 14  },
                    { 'desc' : '153(2) — Services to exporters/export houses',                     'atl' : 1,   'non_atl' : 2   },
                ]
            },

            '154'  : {
                'label'     :'Section 154 — Exports',
                'short'     :'Exports',
                'natures'   :['final'],
                'ref'       :'Division-IV of Part-III of First Schedule',
                'desc'      :'Export WHT rates under Finance Act 2022.',
                'has_slabs' :false,
                'rates':[
                    {'desc' :'Sub-section (1) — Direct export proceeds','atl':1,'non_atl':null,'note':'No change for Non-ATL'},
                    {'desc' :'Sub-sections (3),(3A),(3B),(3C)','atl':1,'non_atl':null,'note':'No change for Non-ATL'},
                ]
            },

            '154A' : {
                'label'     :'Section 154A — Export of IT Services',
                'short'     :'Export of IT Services',
                'natures'   :['final'],
                'ref'       :'Division-IVA of Part-III of First Schedule',
                'desc'      :'WHT on export of IT/IT-enabled services under Finance Act 2022.',
                'has_slabs' :false,
                'rates'     :[
                    {'desc' :'IT/software/IT-Enabled services — PSEB registered','atl':0.25,'non_atl':null,'note':'No change for Non-ATL'},
                    {'desc' :'Any other export of services','atl':1,'non_atl':null,'note':'No change for Non-ATL'},
                ]
            },

            '155' : {
                'label'     :'Section 155 — Rent of Immovable Property',
                'short'     :'Rent',
                'natures'   :['adjustable','final'],
                'ref'       :'Division-V of Part-III of First Schedule r/w R.1 of 10th Schedule',
                'desc'      :'Rent WHT under Finance Act 2020 (TY2021). Non-ATL rate is 100% higher. <strong>Enter annual gross rent.</strong>',
                'has_slabs' :true,
                'slab_type' :'rent',
                'slab_note' :'Finance Act 2023 — Annual Gross Rent Slabs (Individuals & AOP)',
                'slabs'     :rent_slabs_2022,
                'rates'     :[
                    {'desc' :'Individuals & AOP — progressive slab (see above)','atl':'slab','non_atl':'slab'},
                    {'desc' :'Company — flat rate','atl':15,'non_atl':30},
                ]
            },

            '156'  : {
                'label'     :'Section 156 — Prizes & Winnings',
                'short'     :'Prizes & Winnings',
                'natures'   :['final'],
                'ref'       :'Division-VI of Part-III of First Schedule',
                'desc'      :'Tax on prizes and winnings under Finance Act 2022.',
                'has_slabs' :false,
                'rates'     :prizes_rates
            },

            '156A' : {
                'label'     :'Section 156A — Petroleum Products',
                'short'     :'Petroleum Products',
                'natures'   :['final','minimum'],
                'ref'       :'Division-VIA of Part-III of First Schedule',
                'desc'      :'Tax on petroleum dealer margin.',
                'has_slabs' :false,
                'rates'     :petrol_rates
            },

            '233'  : {
                'label'     :'Section 233 — Brokerage & Commission',
                'short'     :'Brokerage & Commission',
                'natures'   :['adjustable'],
                'ref'       :'Division-II of Part-IV of First Schedule',
                'desc'      :'Brokerage and commission WHT under Finance Act 2022.',
                'has_slabs' :false,
                'rates'     :brokerage_rates
            },

            '236A' : {
                'label'     :'Section 236A — Sale by Public Auction',
                'short'     :'Public Auction',
                'natures'   :['adjustable'],
                'ref'       :'Division-VIII of Part-IV of First Schedule',
                'desc'      :'Advance tax on public auction under Finance Act 2022.',
                'has_slabs' :false,
                'rates'     :auction_rates
            },

            '236C' : {
                'label'     :'Section 236C — Transfer of Immovable Property',
                'short'     :'Property Transfer',
                'natures'   :['adjustable'],
                'ref'       :'Division-X of Part-IV of First Schedule',
                'desc'      :'Advance tax on transfer of immovable property under Finance Act 2022.',
                'has_slabs' :false,
                'rates'     :[
                    {'desc':'Gross consideration received','atl':2,'non_atl':4},
                ]
            },

            '236G' : {
                'label'     :'Section 236G — Sales to Distributors/Dealers/Wholesalers',
                'short'     :'Distributor/Dealer/Wholesaler',
                'natures'   :['adjustable'],
                'ref'       :'Division-XIV of Part-IV of First Schedule',
                'desc'      :'Advance tax on sales under Finance Act 2022.',
                'has_slabs' :false,
                'rates'     :[
                    {'desc' :'Fertilizer — recipient on ATL (Both Sales Tax & Income Tax)','atl':0.25,'non_atl':0.7},
                    {'desc' :'Other than fertilizer supplies','atl':0.1,'non_atl':0.2},
                ]
            },

            '236H' : {
                'label'     :'Section 236H — Sales to Retailers',
                'short'     :'Retailer Sales',
                'natures'   :['adjustable'],
                'ref'       :'Division-XV of Part-IV of First Schedule',
                'desc'      :'Advance tax on sales to retailers under Finance Act 2022.',
                'has_slabs' :false,
                'rates'     :[
                    {'desc':'Sales to retailers','atl':0.5,'non_atl':1},
                ]
            },

            '236K' : {
                'label'     :'Section 236K — Purchase of Immovable Property',
                'short'     :'Property Purchase',
                'natures'   :['adjustable'],
                'ref'       :'Division-XVIII of Part-IV of First Schedule',
                'desc'      :'Advance tax on purchase of immovable property under Finance Act 2022.',
                'has_slabs' :false,
                'rates'     :[
                    {'desc':'Purchase of immovable property','atl':2,'non_atl':7},
                ]
            },

            '236Y' : {
                'label':'Section 236Y — Remittance Abroad via Cards',
                'short':'Remittance Abroad',
                'natures':['adjustable'],
                'ref':'Division-XXIII of Part-IV of First Schedule',
                'desc':'Advance tax on amounts remitted abroad via credit/debit/prepaid cards under Finance Act 2022.',
                'has_slabs':false,
                'rates':[
                    {'desc':'Amount remitted abroad via credit/debit/prepaid card','atl':1,'non_atl':2},
                ]
            },

        },

        'TY2021' : {

            '18' : {
                'label'     : 'Section 18 — Income from Business',
                'short'     : 'Business Income',
                'natures'   : [ 'adjustable' ],
                'ref'       : 'Division-I, Part-I of First Schedule',
                'desc'      : 'Tax on income from business under Finance Act 2020 (TY2021). Individual/AOP progressive slabs differ from salary slabs. Company flat rate 29%. <strong>Enter the annual net taxable business income.</strong>',
                'has_slabs' : true,
                'slab_type' : 'Business Income',
                'slab_note' : 'Finance Act 2020 — Annual Taxable Business Income Slabs (Individual / AOP)',
                'slabs'     : biz_2021_slabs,
                'rates'     : [
                    { 'desc' : 'Individual / AOP — progressive slab (see slabs above)', 'atl' : 'slab', 'non_atl' : 'slab' },
                    { 'desc' : 'Company — flat rate',                                    'atl' : 29,     'non_atl' : 29    },
                ],
            },

            '148' : {
                'label':'Section 148 — Imports',
                'short':'Imports',
                'natures':['adjustable','final'],
                'ref':'Part-II of First Schedule r/w R.1 of 10th Schedule',
                'desc':'Import WHT rates as per Finance Act 2020 (updated to 30-06-2021). ATL rates: 1%/2%/5.5%; Non-ATL: double.',
                'has_slabs':false,
                'rates':[
                    {'desc':'Goods — Part-I of 12th Schedule (& SRO 1125/2011 manufacturers)','atl':1,'non_atl':2},
                    {'desc':'Goods — Part-II of 12th Schedule','atl':2,'non_atl':4},
                    {'desc':'Goods — Part-III of 12th Schedule','atl':5.5,'non_atl':11},
                    {'desc':'Pharma Products (not manufactured in Pakistan)','atl':4,'non_atl':8},
                    {'desc':'CKD Kits for Electric Vehicles','atl':1,'non_atl':2},
                    { 'desc' : 'Mobile Phones PCT 8517.1219', 'atl' : null, 'non_atl' : null, 'note' : 'Fixed amount slabs — see FBR WHT 2021 card for value-based slab amounts' },
                ]
            },

            '149' : {
                'label'     : 'Section 149 — Salary',
                'short'     : 'Salary',
                'natures'   : [ 'adjustable' ],
                'ref'       : 'Division-I, Part-I of First Schedule r/w R.10(a) of 10th Schedule',
                'desc'      : 'Salary WHT as per Finance Act 2020 (updated to 30-06-2021). Twelve progressive slabs; tax-free up to Rs.600,000; top rate 35% above Rs.75,000,000. <strong>Enter the employee\'s annual taxable salary.</strong>',
                'has_slabs' : true,
                'slab_type' : 'salary',
                'slab_note' : 'Finance Act 2020 — Annual Taxable Salary Slabs',
                'slabs'     : sal_2021,
                'rates'     : [
                    { 'desc' : 'Annual Taxable Salary — progressive slab (see slabs above)', 'atl' : 'slab', 'non_atl' : 'slab' },
                ],
            },

            '150' : {
                'label':'Section 150 — Dividend',
                'short':'Dividend',
                'natures':['final'],
                'ref':'Division-I, Part-III of First Schedule',
                'desc':'Dividend WHT under Finance Act 2020 (TY2021).',
                'has_slabs':false,
                'rates':[
                    {'desc':'(a) IPPs — pass-through dividend',                       'atl':7.5,'non_atl':15},
                    {'desc':'(b) Mutual funds, REIT and other general cases',         'atl':15, 'non_atl':30},
                    {'desc':'(ba) Company — no tax payable (exemptions/losses)',       'atl':25, 'non_atl':50},
                ]
            },

            '151' : {
                'label':'Section 151 — Profit on Debt',
                'short':'Profit on Debt',
                'natures':['final','adjustable','minimum'],
                'ref':'Division-IA & IB, Part-III of First Schedule',
                'desc':'Profit on debt WHT under Finance Act 2020 (TY2021). Rate 15% for ATL (clauses a-d). Non-ATL: 30%.',
                'has_slabs':false,
                'rates':[
                    {'desc':'Profit on debt — clauses (a),(b),(c),(d) of sub-section (1)', 'atl':15,'non_atl':30},
                    {'desc':'Sukuk by SPV — Company',                                       'atl':25,'non_atl':null,'note':'No change for Non-ATL'},
                    {'desc':'Sukuk by SPV — Individual/AOP return > Rs.1M',                'atl':12.5,'non_atl':null},
                    {'desc':'Sukuk by SPV — Individual/AOP return ≤ Rs.1M',                'atl':10,'non_atl':null},
                ]
            },

            '152' : {
                'label':'Section 152 — Payments to Non-Residents',
                'short':'Non-Residents',
                'natures':['final','adjustable'],
                'ref':'Division-II & IV, Part-I & III of First Schedule',
                'desc':'Non-resident WHT under Finance Act 2020 (TY2021).',
                'has_slabs':false,
                'rates':[
                    {'desc':'Sub-section (1) — General',                       'atl':15,  'non_atl':null,'note':'No change for Non-ATL'},
                    {'desc':'Sub-section (1A) — Royalty/fee technical',        'atl':7,   'non_atl':null},
                    {'desc':'Sub-section (1AA) — Insurance/re-insurance',      'atl':5,   'non_atl':null},
                    {'desc':'Sub-section (1AAA) — Advertisement foreign media','atl':10,  'non_atl':null},
                    {'desc':'Sub-section (1BA) — Foreign TV commercial',       'atl':20,  'non_atl':null},
                    {'desc':'Sub-section (1C) — Digital services offshore',    'atl':5,   'non_atl':null},
                    {'desc':'Sub-section (1D) — Capital gain (SCRA)',          'atl':10,  'non_atl':null},
                    {'desc':'Sub-section (1DA) — Capital gain (FCVA/NRVA)',    'atl':10,  'non_atl':null},
                    {'desc':'Sub-section (1DB-a) — Sukuk: Company',            'atl':25,  'non_atl':null},
                    {'desc':'Sub-section (1DB-b) — Sukuk: Ind/AOP > Rs.1M',   'atl':12.5,'non_atl':null},
                    {'desc':'Sub-section (1DB-c) — Sukuk: Ind/AOP ≤ Rs.1M',   'atl':10,  'non_atl':null},
                    {'desc':'152(2A)(a) — Sale of goods: Company',             'atl':4,   'non_atl':8},
                    {'desc':'152(2A)(a) — Sale of goods: Other than Company',  'atl':4.5, 'non_atl':9},
                    {'desc':'152(2A)(b) — Rendering of certain services',      'atl':3,   'non_atl':6},
                    {'desc':'152(2A)(b) — Services: Company',                  'atl':8,   'non_atl':16},
                    {'desc':'152(2A)(b) — Services: Other than Company',       'atl':10,  'non_atl':20},
                    {'desc':'152(2A)(c) — Contracts: Sports persons',          'atl':10,  'non_atl':20},
                    {'desc':'152(2A)(c) — Contracts: Other than sports',       'atl':7,   'non_atl':14},
                ]
            },

            '153' : {
                'label':'Section 153 — Goods, Services & Contracts',
                'short':'Goods / Services / Contracts',
                'natures':['adjustable','final','minimum'],
                'ref':'Division-III of Part-III of First Schedule',
                'desc':'WHT on goods, services and contracts under Finance Act 2020 (TY2021).',
                'has_slabs':false,
                'rates':[
                    {'desc':'153(1)(a) — Rice, cotton seed or edible oils',                   'atl':1.5,'non_atl':3},
                    {'desc':'153(1)(a) — Sale of goods: Company',                             'atl':4,  'non_atl':8},
                    {'desc':'153(1)(a) — Sale of goods: Any other case',                      'atl':4.5,'non_atl':9},
                    {'desc':'153(1)(b) — Certain services (specific list)',                    'atl':3,  'non_atl':6},
                    {'desc':'153(1)(b) — Other services: Company',                            'atl':8,  'non_atl':16},
                    {'desc':'153(1)(b) — Other services: Any other case',                     'atl':10, 'non_atl':20},
                    {'desc':'153(1)(b) — Payments to electronic & print media (advertising)', 'atl':1.5,'non_atl':3},
                    {'desc':'153(1)(c) — Contracts: Sports person',                           'atl':10, 'non_atl':20},
                    {'desc':'153(1)(c) — Contracts: Company',                                 'atl':6.5,'non_atl':13},
                    {'desc':'153(1)(c) — Contracts: Any other case',                          'atl':7,  'non_atl':14},
                    {'desc':'153(2) — Services to exporters/export houses',                   'atl':1,  'non_atl':2},
                ]
            },

            '154' : {
                'label':'Section 154 — Exports',
                'short':'Exports',
                'natures':['final'],
                'ref':'Division-IV of Part-III of First Schedule',
                'desc':'Export WHT rates under Finance Act 2020 (TY2021).',
                'has_slabs':false,
                'rates':[
                    {'desc':'Sub-section (1) — Direct export proceeds (gross value)','atl':1,'non_atl':null,'note':'No change for Non-ATL'},
                    {'desc':'Sub-sections (3),(3A),(3B),(3C)','atl':1,'non_atl':null,'note':'No change for Non-ATL'},
                    {'desc':'154(2) — Non-export indenting agent commission','atl':5,'non_atl':null,'note':'No change for Non-ATL'},
                    {'desc':'154(2) — Export indenting agent / export buying house','atl':5,'non_atl':null,'note':'No change for Non-ATL'},
                ]
            },

            '154A' : {
                'label':'Section 154A — Export of IT Services',
                'short':'Export of IT Services',
                'natures':['final'],
                'ref':'Division-IVA of Part-III of First Schedule',
                'desc':'WHT on export of IT/IT-enabled services under Finance Act 2020 (TY2021). Newly inserted section.',
                'has_slabs':false,
                'rates':[
                    {'desc':'IT/software/IT-Enabled services — PSEB registered','atl':1,'non_atl':null,'note':'No change for Non-ATL (concessional 0.25% rate for PSEB applicable from TY2022 onward)'},
                    {'desc':'Any other export of services','atl':1,'non_atl':null,'note':'No change for Non-ATL'},
                ]
            },

            '155' : {
                'label':'Section 155 — Rent of Immovable Property',
                'short':'Rent',
                'natures':['adjustable','final'],
                'ref':'Division-V of Part-III of First Schedule r/w R.1 of 10th Schedule',
                'desc':'Rent WHT under Finance Act 2020 (TY2021). Non-ATL rate is 100% higher. <strong>Enter annual gross rent.</strong>',
                'has_slabs':true,
                'slab_type':'rent',
                'slab_note':'Finance Act 2020/2021 — Annual Gross Rent Slabs (Individuals & AOP)',
                'slabs':rent_slabs_2021,
                'rates':[
                    {'desc':'Individuals & AOP — progressive slab (see above)','atl':'slab','non_atl':'slab'},
                    {'desc':'Company — flat rate','atl':15,'non_atl':30},
                ]
            },

            '156'  : {
                'label':'Section 156 — Prizes & Winnings',
                'short':'Prizes & Winnings',
                'natures':['final'],
                'ref':'Division-VI of Part-III of First Schedule',
                'desc':'Tax on prizes and winnings under Finance Act 2020 (TY2021).',
                'has_slabs':false,
                'rates':prizes_rates
            },

            '156A' : {
                'label':'Section 156A — Petroleum Products',
                'short':'Petroleum Products',
                'natures':['final','minimum'],
                'ref':'Division-VIA of Part-III of First Schedule',
                'desc':'Tax on petroleum dealer margin.',
                'has_slabs':false,
                'rates':petrol_rates
            },

            '233'  : {
                'label':'Section 233 — Brokerage & Commission',
                'short':'Brokerage & Commission',
                'natures':['adjustable'],
                'ref':'Division-II of Part-IV of First Schedule',
                'desc':'Brokerage and commission WHT under Finance Act 2020 (TY2021).',
                'has_slabs':false,
                'rates':brokerage_rates
            },

            '236A' : {
                'label':'Section 236A — Sale by Public Auction',
                'short':'Public Auction',
                'natures':['adjustable'],
                'ref':'Division-VIII of Part-IV of First Schedule',
                'desc':'Advance tax on public auction under Finance Act 2020 (TY2021).',
                'has_slabs':false,
                'rates':auction_rates
            },

            '236C' : {
                'label':'Section 236C — Transfer of Immovable Property',
                'short':'Property Transfer',
                'natures':['adjustable'],
                'ref':'Division-X of Part-IV of First Schedule',
                'desc':'Advance tax on transfer of immovable property under Finance Act 2020. ATL: 1%, Non-ATL: 2%.',
                'has_slabs':false,
                'rates':[
                    {'desc':'Gross consideration received','atl':1,'non_atl':2},
                ]
            },

            '236G' : {
                'label':'Section 236G — Sales to Distributors/Dealers/Wholesalers',
                'short':'Distributor/Dealer/Wholesaler',
                'natures':['adjustable'],
                'ref':'Division-XIV of Part-IV of First Schedule',
                'desc':'Advance tax on sales under Finance Act 2020 (TY2021).',
                'has_slabs':false,
                'rates':[
                    {'desc':'Fertilizer (ATL for both Sales Tax & Income Tax)','atl':0.7,'non_atl':1.4},
                    {'desc':'Other than fertilizer supplies','atl':0.1,'non_atl':0.2},
                ]
            },

            '236H' : {
                'label':'Section 236H — Sales to Retailers',
                'short':'Retailer Sales',
                'natures':['adjustable'],
                'ref':'Division-XV of Part-IV of First Schedule',
                'desc':'Advance tax on sales to retailers under Finance Act 2020 (TY2021).',
                'has_slabs':false,
                'rates':[
                    {'desc':'Sales to retailers','atl':0.5,'non_atl':1},
                ]
            },

            '236K' : {
                'label':'Section 236K — Purchase of Immovable Property',
                'short':'Property Purchase',
                'natures':['adjustable'],
                'ref':'Division-XVIII of Part-IV of First Schedule',
                'desc':'Advance tax on purchase of immovable property under Finance Act 2020. ATL: 1%, Non-ATL: 2%.',
                'has_slabs':false,
                'rates':[
                    {'desc':'Purchase of immovable property','atl':1,'non_atl':2},
                ]
            },

        },

    };

  })(mergeRows);
})();
