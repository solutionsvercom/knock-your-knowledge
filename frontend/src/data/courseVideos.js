/**
 * 5 topics × 4 videos = 20 lessons per internship course.
 * Upload later to Cloudinary using the publicId on each lesson
 * (folder kyk/courses/{slug}/t01 … t05).
 */
import { COURSE_BLOGS, isCareerGuide, slugifyTitle } from "./courseBlogs";
import { cloudinaryVideoUrl, optimizeCloudinaryVideoUrl } from "@/config/cloudinary";
import { courseUnitPrice } from "@/config/pricing";
import { guidePdfForLesson, quizPdfForLesson } from "./courseGuides";

const LESSON_LABELS = [
  "Introduction",
  "Core concepts",
  "Hands-on practice",
  "Project & recap",
];

const LESSON_MINS = [8, 12, 15, 10];

/**
 * Optional overrides after videos are uploaded.
 * Example:
 * { "python-programming": { "t01-v01": { publicId: "kyk/courses/python-programming/t01/v01", ready: true } } }
 *
 * Full `url` wins over the generated Cloudinary path. Course videos live at clouds `dxfzm62bv`
 * or `dzqn75ugc`, with public IDs at the upload root (not under kyk/courses/…). Delivery
 * compression is applied via optimizeCloudinaryVideoUrl (eco quality + capped 1280p H.264 MP4).
 */
export const COURSE_VIDEO_OVERRIDES = {
  "python-programming": {
    "t01-v01": {
      publicId: "Python_Basics_Introduction_Video-compressed_kw0mwm",
      url: "https://res.cloudinary.com/dxfzm62bv/video/upload/v1796917303/Python_Basics_Introduction_Video-compressed_kw0mwm.mp4",
    },
    "t01-v02": {
      publicId: "Python_Basics_Core_concepts_Video-compressed_ezc93u",
      url: "https://res.cloudinary.com/dxfzm62bv/video/upload/v1796917303/Python_Basics_Core_concepts_Video-compressed_ezc93u.mp4",
    },
    "t01-v03": {
      publicId: "Python_Basics_Hands-on_practice_Video-compressed_xwdogx",
      url: "https://res.cloudinary.com/dxfzm62bv/video/upload/v1796917301/Python_Basics_Hands-on_practice_Video-compressed_xwdogx.mp4",
    },
    "t01-v04": {
      publicId: "Python_Basics_Project_recap_Video-compressed_so9er5",
      url: "https://res.cloudinary.com/dxfzm62bv/video/upload/v1796917300/Python_Basics_Project_recap_Video-compressed_so9er5.mp4",
    },
    "t02-v01": {
      publicId: "Functions_Modules_Introduction_Video-compressed_b7m2af",
      url: "https://res.cloudinary.com/dxfzm62bv/video/upload/v1796917280/Functions_Modules_Introduction_Video-compressed_b7m2af.mp4",
    },
    "t02-v02": {
      publicId: "Functions_Modules_Core_concepts_Video-compressed_rer0db",
      url: "https://res.cloudinary.com/dxfzm62bv/video/upload/v1796917261/Functions_Modules_Core_concepts_Video-compressed_rer0db.mp4",
    },
    "t02-v03": {
      publicId: "Functions_Modules_Hands-on_practice_Video-compressed_wwqy2i",
      url: "https://res.cloudinary.com/dxfzm62bv/video/upload/v1796917264/Functions_Modules_Hands-on_practice_Video-compressed_wwqy2i.mp4",
    },
    "t02-v04": {
      publicId: "Functions_Modules_Project_recap_Video-compressed_kelnki",
      url: "https://res.cloudinary.com/dxfzm62bv/video/upload/v1796917295/Functions_Modules_Project_recap_Video-compressed_kelnki.mp4",
    },
    "t03-v01": {
      publicId: "OOP_Concepts_Introduction_Video-compressed_udhr3e",
      url: "https://res.cloudinary.com/dxfzm62bv/video/upload/v1796917286/OOP_Concepts_Introduction_Video-compressed_udhr3e.mp4",
    },
    "t03-v02": {
      publicId: "OOP_Concepts_Core_concepts_Video-compressed_ruaczy",
      url: "https://res.cloudinary.com/dxfzm62bv/video/upload/v1796917295/OOP_Concepts_Core_concepts_Video-compressed_ruaczy.mp4",
    },
    "t03-v03": {
      publicId: "OOP_Concepts_Hands-on_practice_Video-compressed_vf0uww",
      url: "https://res.cloudinary.com/dxfzm62bv/video/upload/v1796917298/OOP_Concepts_Hands-on_practice_Video-compressed_vf0uww.mp4",
    },
    "t03-v04": {
      publicId: "OOP_in_Python__The_Blueprint-compressed_at1sey",
      url: "https://res.cloudinary.com/dxfzm62bv/video/upload/v1796917308/OOP_in_Python__The_Blueprint-compressed_at1sey.mp4",
    },
    "t04-v01": {
      publicId: "File_IO_APIs_Introduction_Video-compressed_ka4nts",
      url: "https://res.cloudinary.com/dxfzm62bv/video/upload/v1796917291/File_IO_APIs_Introduction_Video-compressed_ka4nts.mp4",
    },
    "t04-v02": {
      publicId: "File_IO_APIs_Core_concepts_Video-compressed_qkim9y",
      url: "https://res.cloudinary.com/dxfzm62bv/video/upload/v1796917271/File_IO_APIs_Core_concepts_Video-compressed_qkim9y.mp4",
    },
    "t04-v03": {
      publicId: "File_IO_APIs_Hands-on_practice_Video-compressed_ljr9ux",
      url: "https://res.cloudinary.com/dxfzm62bv/video/upload/v1796917273/File_IO_APIs_Hands-on_practice_Video-compressed_ljr9ux.mp4",
    },
    "t04-v04": {
      publicId: "File_IO_APIs_Project_recap_Video-compressed_jqvsbk",
      url: "https://res.cloudinary.com/dxfzm62bv/video/upload/v1796917277/File_IO_APIs_Project_recap_Video-compressed_jqvsbk.mp4",
    },
    "t05-v01": {
      publicId: "Capstone_Project_Introduction_Video-compressed_mh561o",
      url: "https://res.cloudinary.com/dxfzm62bv/video/upload/v1796917275/Capstone_Project_Introduction_Video-compressed_mh561o.mp4",
    },
    "t05-v02": {
      publicId: "Capstone_Project_Core_concepts_Video-compressed_g3zt84",
      url: "https://res.cloudinary.com/dxfzm62bv/video/upload/v1796917292/Capstone_Project_Core_concepts_Video-compressed_g3zt84.mp4",
    },
    "t05-v03": {
      publicId: "Capstone_Project_Hands-on_practice_Video-compressed_pikqht",
      url: "https://res.cloudinary.com/dxfzm62bv/video/upload/v1796917287/Capstone_Project_Hands-on_practice_Video-compressed_pikqht.mp4",
    },
    "t05-v04": {
      publicId: "Capstone_Project_Project_recap_Video-compressed_ipmqvx",
      url: "https://res.cloudinary.com/dxfzm62bv/video/upload/v1796917290/Capstone_Project_Project_recap_Video-compressed_ipmqvx.mp4",
    },
  },
  "sql-for-data-analysis": {
    "t01-v01": {
      publicId: "SQL_Basics_Introduction_video-compressed_wyores",
      url: "https://res.cloudinary.com/dxfzm62bv/video/upload/v1796918079/SQL_Basics_Introduction_video-compressed_wyores.mp4",
    },
    "t01-v02": {
      publicId: "SQL_Basics_Core_concepts_video-compressed_ad869n",
      url: "https://res.cloudinary.com/dxfzm62bv/video/upload/v1796918065/SQL_Basics_Core_concepts_video-compressed_ad869n.mp4",
    },
    "t01-v03": {
      publicId: "SQL_Basics_Hands-on_practice_video-compressed_deutd4",
      url: "https://res.cloudinary.com/dxfzm62bv/video/upload/v1796918070/SQL_Basics_Hands-on_practice_video-compressed_deutd4.mp4",
    },
    "t01-v04": {
      publicId: "SQL_Basics_Project_recap_video-compressed_swr4di",
      url: "https://res.cloudinary.com/dxfzm62bv/video/upload/v1796918073/SQL_Basics_Project_recap_video-compressed_swr4di.mp4",
    },
    "t02-v01": {
      publicId: "Joins_Aggregations_Introduction_video-compressed_zaxyh8",
      url: "https://res.cloudinary.com/dxfzm62bv/video/upload/v1796918068/Joins_Aggregations_Introduction_video-compressed_zaxyh8.mp4",
    },
    "t02-v02": {
      publicId: "Joins_Aggregations_Core_concepts_video-compressed_bid5wk",
      url: "https://res.cloudinary.com/dxfzm62bv/video/upload/v1796918069/Joins_Aggregations_Core_concepts_video-compressed_bid5wk.mp4",
    },
    "t02-v03": {
      publicId: "Joins_Aggregations_Hands-on_practice_video-compressed_bfcilq",
      url: "https://res.cloudinary.com/dxfzm62bv/video/upload/v1796918062/Joins_Aggregations_Hands-on_practice_video-compressed_bfcilq.mp4",
    },
    "t02-v04": {
      publicId: "Joins_Aggregations_Project_recap_video-compressed_fhgoko",
      url: "https://res.cloudinary.com/dxfzm62bv/video/upload/v1796918069/Joins_Aggregations_Project_recap_video-compressed_fhgoko.mp4",
    },
    "t03-v01": {
      publicId: "Window_Functions_Introduction_Video-compressed_xzmyrd",
      url: "https://res.cloudinary.com/dxfzm62bv/video/upload/v1796918077/Window_Functions_Introduction_Video-compressed_xzmyrd.mp4",
    },
    "t03-v02": {
      publicId: "Window_Functions_Core_concepts_video-compressed_ubcnnb",
      url: "https://res.cloudinary.com/dxfzm62bv/video/upload/v1796918073/Window_Functions_Core_concepts_video-compressed_ubcnnb.mp4",
    },
    "t03-v03": {
      publicId: "Window_Functions_Hands-on_practice_Video-compressed_bookmz",
      url: "https://res.cloudinary.com/dxfzm62bv/video/upload/v1796918105/Window_Functions_Hands-on_practice_Video-compressed_bookmz.mp4",
    },
    "t03-v04": {
      publicId: "Window_Functions_Project_recap_Video-compressed_zhfkm9",
      url: "https://res.cloudinary.com/dxfzm62bv/video/upload/v1796918085/Window_Functions_Project_recap_Video-compressed_zhfkm9.mp4",
    },
    "t04-v01": {
      publicId: "Stored_Procedures_Introduction_Video-compressed_fvan2z",
      url: "https://res.cloudinary.com/dxfzm62bv/video/upload/v1796918084/Stored_Procedures_Introduction_Video-compressed_fvan2z.mp4",
    },
    "t04-v02": {
      publicId: "Stored_Procedures_-_Core_concept_Video-compressed_jygxip",
      url: "https://res.cloudinary.com/dxfzm62bv/video/upload/v1796918079/Stored_Procedures_-_Core_concept_Video-compressed_jygxip.mp4",
    },
    "t04-v03": {
      publicId: "Stored_Procedures_Hands-on_practice_Video-compressed_mxifmv",
      url: "https://res.cloudinary.com/dxfzm62bv/video/upload/v1796918093/Stored_Procedures_Hands-on_practice_Video-compressed_mxifmv.mp4",
    },
    "t04-v04": {
      publicId: "Stored_Procedures_Project_recap_Video-compressed_f8mezm",
      url: "https://res.cloudinary.com/dxfzm62bv/video/upload/v1796918083/Stored_Procedures_Project_recap_Video-compressed_f8mezm.mp4",
    },
    "t05-v01": {
      publicId: "Analytics_Project_Introduction_Video-compressed_yztcua",
      url: "https://res.cloudinary.com/dxfzm62bv/video/upload/v1796918023/Analytics_Project_Introduction_Video-compressed_yztcua.mp4",
    },
    "t05-v02": {
      publicId: "Analytics_Project_Core_concepts_Video-compressed_oiqh2w",
      url: "https://res.cloudinary.com/dxfzm62bv/video/upload/v1796918034/Analytics_Project_Core_concepts_Video-compressed_oiqh2w.mp4",
    },
    "t05-v03": {
      publicId: "Analytics_Project_Hands-on_practice_Video-compressed_af0gsb",
      url: "https://res.cloudinary.com/dxfzm62bv/video/upload/v1796918049/Analytics_Project_Hands-on_practice_Video-compressed_af0gsb.mp4",
    },
    "t05-v04": {
      publicId: "Analytics_Project_Project_recap_Video-compressed_yuz5pu",
      url: "https://res.cloudinary.com/dxfzm62bv/video/upload/v1796918049/Analytics_Project_Project_recap_Video-compressed_yuz5pu.mp4",
    },
  },
  "python-for-analytics": {
    "t01-v01": {
      publicId: "Data_Cleaning_Introduction_video-compressed_hnsezy",
      url: "https://res.cloudinary.com/dxfzm62bv/video/upload/v1796917887/Data_Cleaning_Introduction_video-compressed_hnsezy.mp4",
    },
    "t01-v02": {
      publicId: "Data_Cleaning_Core_concepts_Video-compressed_bnbes8",
      url: "https://res.cloudinary.com/dxfzm62bv/video/upload/v1796917905/Data_Cleaning_Core_concepts_Video-compressed_bnbes8.mp4",
    },
    "t01-v03": {
      publicId: "Data_Cleaning_Hands-on_practice_Video-compressed_k5a7do",
      url: "https://res.cloudinary.com/dxfzm62bv/video/upload/v1796917884/Data_Cleaning_Hands-on_practice_Video-compressed_k5a7do.mp4",
    },
    "t01-v04": {
      publicId: "Data_Cleaning_Project_recap_video-compressed_qlpdhx",
      url: "https://res.cloudinary.com/dxfzm62bv/video/upload/v1796917904/Data_Cleaning_Project_recap_video-compressed_qlpdhx.mp4",
    },
    "t02-v01": {
      publicId: "Exploratory_Analysis_Introduction_video-compressed_gbgqvx",
      url: "https://res.cloudinary.com/dxfzm62bv/video/upload/v1796917920/Exploratory_Analysis_Introduction_video-compressed_gbgqvx.mp4",
    },
    "t02-v02": {
      publicId: "Exploratory_Analysis_Core_concepts_Video-compressed_ujvo42",
      url: "https://res.cloudinary.com/dxfzm62bv/video/upload/v1796917910/Exploratory_Analysis_Core_concepts_Video-compressed_ujvo42.mp4",
    },
    "t02-v03": {
      publicId: "Exploratory_Analysis_Hands-on_practice_Video-compressed_cfoymw",
      url: "https://res.cloudinary.com/dxfzm62bv/video/upload/v1796917904/Exploratory_Analysis_Hands-on_practice_Video-compressed_cfoymw.mp4",
    },
    "t02-v04": {
      publicId: "Exploratory_Analysis_Project_recap_Video-compressed_ztvufx",
      url: "https://res.cloudinary.com/dxfzm62bv/video/upload/v1796917899/Exploratory_Analysis_Project_recap_Video-compressed_ztvufx.mp4",
    },
    "t03-v01": {
      publicId: "Visualisation_Introduction_Video-compressed_macfv7",
      url: "https://res.cloudinary.com/dxfzm62bv/video/upload/v1796917934/Visualisation_Introduction_Video-compressed_macfv7.mp4",
    },
    "t03-v02": {
      publicId: "Visualisation_Core_Concept_Video-compressed_j0upbh",
      url: "https://res.cloudinary.com/dxfzm62bv/video/upload/v1796917914/Visualisation_Core_Concept_Video-compressed_j0upbh.mp4",
    },
    "t03-v03": {
      publicId: "Visualisation_Hands-on_practice_video-compressed_yjjgjr",
      url: "https://res.cloudinary.com/dxfzm62bv/video/upload/v1796917925/Visualisation_Hands-on_practice_video-compressed_yjjgjr.mp4",
    },
    "t03-v04": {
      publicId: "Visualisation_Project_recap_video-compressed_byol05",
      url: "https://res.cloudinary.com/dxfzm62bv/video/upload/v1796917924/Visualisation_Project_recap_video-compressed_byol05.mp4",
    },
    "t04-v01": {
      publicId: "Reporting_Automation_Introduction_Video-compressed_ekh0zq",
      url: "https://res.cloudinary.com/dxfzm62bv/video/upload/v1796917931/Reporting_Automation_Introduction_Video-compressed_ekh0zq.mp4",
    },
    "t04-v02": {
      publicId: "Reporting_Automation_Core_concepts_Video-compressed_wnceoe",
      url: "https://res.cloudinary.com/dxfzm62bv/video/upload/v1796917912/Reporting_Automation_Core_concepts_Video-compressed_wnceoe.mp4",
    },
    "t04-v03": {
      publicId: "Reporting_Automation_Hands-on_practice_video-compressed_hfh65o",
      url: "https://res.cloudinary.com/dxfzm62bv/video/upload/v1796917908/Reporting_Automation_Hands-on_practice_video-compressed_hfh65o.mp4",
    },
    "t04-v04": {
      publicId: "Reporting_Automation_Project_recap_video-compressed_qq9bo9",
      url: "https://res.cloudinary.com/dxfzm62bv/video/upload/v1796917918/Reporting_Automation_Project_recap_video-compressed_qq9bo9.mp4",
    },
    "t05-v01": {
      publicId: "Business_Project_Introduction_Video-compressed_qsjgda",
      url: "https://res.cloudinary.com/dxfzm62bv/video/upload/v1796917920/Business_Project_Introduction_Video-compressed_qsjgda.mp4",
    },
    "t05-v02": {
      publicId: "Business_Project_Core_concepts_Video-compressed_hmpyry",
      url: "https://res.cloudinary.com/dxfzm62bv/video/upload/v1796917925/Business_Project_Core_concepts_Video-compressed_hmpyry.mp4",
    },
    "t05-v03": {
      publicId: "Business_Project_Hands-on_practice_Video-compressed_jx4uqm",
      url: "https://res.cloudinary.com/dxfzm62bv/video/upload/v1796917894/Business_Project_Hands-on_practice_Video-compressed_jx4uqm.mp4",
    },
    "t05-v04": {
      publicId: "Business_Project_Project_recap_Video-compressed_vrkvgj",
      url: "https://res.cloudinary.com/dxfzm62bv/video/upload/v1796917893/Business_Project_Project_recap_Video-compressed_vrkvgj.mp4",
    },
  },
  "power-bi-dashboarding": {
    "t01-v01": {
      publicId: "Power_BI_Basics_Introduction_Video-compressed_niqofc",
      url: "https://res.cloudinary.com/dxfzm62bv/video/upload/v1796917780/Power_BI_Basics_Introduction_Video-compressed_niqofc.mp4",
    },
    "t01-v02": {
      publicId: "Power_BI_Basics_Core_concepts_video-compressed_ilrkcy",
      url: "https://res.cloudinary.com/dxfzm62bv/video/upload/v1796917776/Power_BI_Basics_Core_concepts_video-compressed_ilrkcy.mp4",
    },
    "t01-v03": {
      publicId: "Power_BI_Basics_Hands-on_practice_Video-compressed_touzbn",
      url: "https://res.cloudinary.com/dxfzm62bv/video/upload/v1796917768/Power_BI_Basics_Hands-on_practice_Video-compressed_touzbn.mp4",
    },
    "t01-v04": {
      publicId: "Power_BI_Basics_Project_recap_Video-compressed_fffyds",
      url: "https://res.cloudinary.com/dxfzm62bv/video/upload/v1796917770/Power_BI_Basics_Project_recap_Video-compressed_fffyds.mp4",
    },
    "t02-v01": {
      publicId: "DAX_Formulas_Introduction_Video-compressed_olimqq",
      url: "https://res.cloudinary.com/dxfzm62bv/video/upload/v1796917761/DAX_Formulas_Introduction_Video-compressed_olimqq.mp4",
    },
    "t02-v02": {
      publicId: "DAX_Formulas_Core_concepts_Video-compressed_ukkugh",
      url: "https://res.cloudinary.com/dxfzm62bv/video/upload/v1796917769/DAX_Formulas_Core_concepts_Video-compressed_ukkugh.mp4",
    },
    "t02-v03": {
      publicId: "DAX_Formulas_Hands-on_practice_Video-compressed_ouo1jw",
      url: "https://res.cloudinary.com/dxfzm62bv/video/upload/v1796917745/DAX_Formulas_Hands-on_practice_Video-compressed_ouo1jw.mp4",
    },
    "t02-v04": {
      publicId: "DAX_Formulas_Projct_recap_Video-compressed_h5ce91",
      url: "https://res.cloudinary.com/dxfzm62bv/video/upload/v1796917756/DAX_Formulas_Projct_recap_Video-compressed_h5ce91.mp4",
    },
    "t03-v01": {
      publicId: "Data_Modelling_Introduction_Video-compressed_ljuy8o",
      url: "https://res.cloudinary.com/dxfzm62bv/video/upload/v1796917753/Data_Modelling_Introduction_Video-compressed_ljuy8o.mp4",
    },
    "t03-v02": {
      publicId: "Data_Modelling_Core_concepts_Video-compressed_q4b55l",
      url: "https://res.cloudinary.com/dxfzm62bv/video/upload/v1796917760/Data_Modelling_Core_concepts_Video-compressed_q4b55l.mp4",
    },
    "t03-v03": {
      publicId: "Data_Modelling_Hands-on_practice_Video-compressed_efvcao",
      url: "https://res.cloudinary.com/dxfzm62bv/video/upload/v1796917761/Data_Modelling_Hands-on_practice_Video-compressed_efvcao.mp4",
    },
    "t03-v04": {
      publicId: "Data_Modelling_Project_recap_Video-compressed_fjqnu0",
      url: "https://res.cloudinary.com/dxfzm62bv/video/upload/v1796917750/Data_Modelling_Project_recap_Video-compressed_fjqnu0.mp4",
    },
    "t04-v01": {
      publicId: "Visuals_Filters_Introduction_Video-compressed_drctiy",
      url: "https://res.cloudinary.com/dxfzm62bv/video/upload/v1796917784/Visuals_Filters_Introduction_Video-compressed_drctiy.mp4",
    },
    "t04-v02": {
      publicId: "Visuals_Filters_Core_concepts_video-compressed_e5pesf",
      url: "https://res.cloudinary.com/dxfzm62bv/video/upload/v1796917780/Visuals_Filters_Core_concepts_video-compressed_e5pesf.mp4",
    },
    "t04-v03": {
      publicId: "Visuals_Filters_Hands-on_practice_video-compressed_nsdobe",
      url: "https://res.cloudinary.com/dxfzm62bv/video/upload/v1796917775/Visuals_Filters_Hands-on_practice_video-compressed_nsdobe.mp4",
    },
    "t04-v04": {
      publicId: "Visuals_Filters_Project_recap_Video-compressed_vsahs9",
      url: "https://res.cloudinary.com/dxfzm62bv/video/upload/v1796917776/Visuals_Filters_Project_recap_Video-compressed_vsahs9.mp4",
    },
    "t05-v01": {
      publicId: "Live_Dashboard_Introduction_Video-compressed_drurz1",
      url: "https://res.cloudinary.com/dxfzm62bv/video/upload/v1796917781/Live_Dashboard_Introduction_Video-compressed_drurz1.mp4",
    },
    "t05-v02": {
      publicId: "Live_Dashboard_Core_concepts_Video-compressed_qggkms",
      url: "https://res.cloudinary.com/dxfzm62bv/video/upload/v1796917784/Live_Dashboard_Core_concepts_Video-compressed_qggkms.mp4",
    },
    "t05-v03": {
      publicId: "Live_Dashboard_Hands-on_practice_Video-compressed_bd2v5z",
      url: "https://res.cloudinary.com/dxfzm62bv/video/upload/v1796917759/Live_Dashboard_Hands-on_practice_Video-compressed_bd2v5z.mp4",
    },
    "t05-v04": {
      publicId: "Live_Dashboard_Project_recap_Video-compressed_dmpwk9",
      url: "https://res.cloudinary.com/dxfzm62bv/video/upload/v1796917769/Live_Dashboard_Project_recap_Video-compressed_dmpwk9.mp4",
    },
  },
  "tableau-visualization": {
    "t01-v01": {
      publicId: "Tableau_Basics_Introduction_Video-compressed_eiwu9t",
      url: "https://res.cloudinary.com/dxfzm62bv/video/upload/v1796918246/Tableau_Basics_Introduction_Video-compressed_eiwu9t.mp4",
    },
    "t01-v02": {
      publicId: "Tableau_Basics_Core_concepts_Video-compressed_cqlowd",
      url: "https://res.cloudinary.com/dxfzm62bv/video/upload/v1796918251/Tableau_Basics_Core_concepts_Video-compressed_cqlowd.mp4",
    },
    "t01-v03": {
      publicId: "Tableau_Basics_Hands-on_practice_Video-compressed_dbjkri",
      url: "https://res.cloudinary.com/dxfzm62bv/video/upload/v1796918241/Tableau_Basics_Hands-on_practice_Video-compressed_dbjkri.mp4",
    },
    "t01-v04": {
      publicId: "Tableau_Basics_Project_recap_Video-compressed_y1jrjf",
      url: "https://res.cloudinary.com/dxfzm62bv/video/upload/v1796918264/Tableau_Basics_Project_recap_Video-compressed_y1jrjf.mp4",
    },
    "t02-v01": {
      publicId: "Calculated_Fields_Introduction_Video-compressed_wmubmk",
      url: "https://res.cloudinary.com/dxfzm62bv/video/upload/v1796918218/Calculated_Fields_Introduction_Video-compressed_wmubmk.mp4",
    },
    "t02-v02": {
      publicId: "Calculated_Fields_Core_concepts_Video-compressed_z4m43n",
      url: "https://res.cloudinary.com/dxfzm62bv/video/upload/v1796918229/Calculated_Fields_Core_concepts_Video-compressed_z4m43n.mp4",
    },
    "t02-v03": {
      publicId: "Calculated_Fields_Hands-on_practice_Video-compressed_rv3nmq",
      url: "https://res.cloudinary.com/dxfzm62bv/video/upload/v1796918202/Calculated_Fields_Hands-on_practice_Video-compressed_rv3nmq.mp4",
    },
    "t02-v04": {
      publicId: "Calculated_Fields_Project_recap_Video-compressed_tfwzey",
      url: "https://res.cloudinary.com/dxfzm62bv/video/upload/v1796918228/Calculated_Fields_Project_recap_Video-compressed_tfwzey.mp4",
    },
    "t03-v01": {
      publicId: "Dashboard_Design_Introduction_Video-compressed_anvnox",
      url: "https://res.cloudinary.com/dxfzm62bv/video/upload/v1796918223/Dashboard_Design_Introduction_Video-compressed_anvnox.mp4",
    },
    "t03-v02": {
      publicId: "Dashboard_Design_Core_concepts_Video-compressed_oay9z5",
      url: "https://res.cloudinary.com/dxfzm62bv/video/upload/v1796918238/Dashboard_Design_Core_concepts_Video-compressed_oay9z5.mp4",
    },
    "t03-v03": {
      publicId: "Dashboard_Design_Hands-on_practice_Video-compressed_ummjih",
      url: "https://res.cloudinary.com/dxfzm62bv/video/upload/v1796918223/Dashboard_Design_Hands-on_practice_Video-compressed_ummjih.mp4",
    },
    "t03-v04": {
      publicId: "Dashboard_Design_Project_recap_Video-compressed_jgqoi4",
      url: "https://res.cloudinary.com/dxfzm62bv/video/upload/v1796918234/Dashboard_Design_Project_recap_Video-compressed_jgqoi4.mp4",
    },
    "t04-v01": {
      publicId: "Data_Blending_Introduction_video-compressed_vlve8a",
      url: "https://res.cloudinary.com/dxfzm62bv/video/upload/v1796918243/Data_Blending_Introduction_video-compressed_vlve8a.mp4",
    },
    "t04-v02": {
      publicId: "Data_Blending_Core_concepts_Video-compressed_j35yaa",
      url: "https://res.cloudinary.com/dxfzm62bv/video/upload/v1796918236/Data_Blending_Core_concepts_Video-compressed_j35yaa.mp4",
    },
    "t04-v03": {
      publicId: "Data_Blending_Hands-on_practice_Video-compressed_fxsjop",
      url: "https://res.cloudinary.com/dxfzm62bv/video/upload/v1796918232/Data_Blending_Hands-on_practice_Video-compressed_fxsjop.mp4",
    },
    "t04-v04": {
      publicId: "Data_Blending_Project_recap_Video-compressed_guap5j",
      url: "https://res.cloudinary.com/dxfzm62bv/video/upload/v1796918243/Data_Blending_Project_recap_Video-compressed_guap5j.mp4",
    },
    "t05-v01": {
      publicId: "Storytelling_Introduction_Vide-compressed_cfsa3j",
      url: "https://res.cloudinary.com/dxfzm62bv/video/upload/v1796918244/Storytelling_Introduction_Vide-compressed_cfsa3j.mp4",
    },
    "t05-v02": {
      publicId: "Storytelling_Core_concepts_Video-compressed_sjop7z",
      url: "https://res.cloudinary.com/dxfzm62bv/video/upload/v1796918234/Storytelling_Core_concepts_Video-compressed_sjop7z.mp4",
    },
    "t05-v03": {
      publicId: "Storytelling_Hands-on_practice_Video_recap_Video-compressed_qzgchr",
      url: "https://res.cloudinary.com/dxfzm62bv/video/upload/v1796918248/Storytelling_Hands-on_practice_Video_recap_Video-compressed_qzgchr.mp4",
    },
    "t05-v04": {
      publicId: "Storytelling_Project_recap_Video-compressed_dznk0m",
      url: "https://res.cloudinary.com/dxfzm62bv/video/upload/v1796918254/Storytelling_Project_recap_Video-compressed_dznk0m.mp4",
    },
  },
  "jira-for-project-management": {
    "t01-v01": {
      publicId: "Jira_Basics_Introduction_Video-compressed_auv5bz",
      url: "https://res.cloudinary.com/dxfzm62bv/video/upload/v1796917613/Jira_Basics_Introduction_Video-compressed_auv5bz.mp4",
    },
    "t01-v02": {
      publicId: "Jira_Basics_Core_concepts_Video-compressed_ka4pmi",
      url: "https://res.cloudinary.com/dxfzm62bv/video/upload/v1796917588/Jira_Basics_Core_concepts_Video-compressed_ka4pmi.mp4",
    },
    "t01-v03": {
      publicId: "Jira_Basics_Hands-on_practice_Video-compressed_j8qhrp",
      url: "https://res.cloudinary.com/dxfzm62bv/video/upload/v1796917608/Jira_Basics_Hands-on_practice_Video-compressed_j8qhrp.mp4",
    },
    "t01-v04": {
      publicId: "Jira_Basics_Project_recap_Video-compressed_dr3kpb",
      url: "https://res.cloudinary.com/dxfzm62bv/video/upload/v1796917608/Jira_Basics_Project_recap_Video-compressed_dr3kpb.mp4",
    },
    "t02-v01": {
      publicId: "Scrum_Kanban_Introduction_Video-compressed_xcoaj7",
      url: "https://res.cloudinary.com/dxfzm62bv/video/upload/v1796917624/Scrum_Kanban_Introduction_Video-compressed_xcoaj7.mp4",
    },
    "t02-v02": {
      publicId: "Scrum_Kanban_Core_concepts_Video-compressed_zveuml",
      url: "https://res.cloudinary.com/dxfzm62bv/video/upload/v1796917624/Scrum_Kanban_Core_concepts_Video-compressed_zveuml.mp4",
    },
    "t02-v03": {
      publicId: "Scrum_Kanban_Hands-on_practice_Video-compressed_fgbnjr",
      url: "https://res.cloudinary.com/dxfzm62bv/video/upload/v1796917620/Scrum_Kanban_Hands-on_practice_Video-compressed_fgbnjr.mp4",
    },
    "t02-v04": {
      publicId: "Scrum_Kanban_Project_recap_Video-compressed_r4yzps",
      url: "https://res.cloudinary.com/dxfzm62bv/video/upload/v1796917624/Scrum_Kanban_Project_recap_Video-compressed_r4yzps.mp4",
    },
    "t03-v01": {
      publicId: "Backlogs_Sprints_Introduction_Video-compressed_ga5hf4",
      url: "https://res.cloudinary.com/dxfzm62bv/video/upload/v1796917597/Backlogs_Sprints_Introduction_Video-compressed_ga5hf4.mp4",
    },
    "t03-v02": {
      publicId: "Backlogs_Sprints_Core_concepts_Video-compressed_apkzzd",
      url: "https://res.cloudinary.com/dxfzm62bv/video/upload/v1796917595/Backlogs_Sprints_Core_concepts_Video-compressed_apkzzd.mp4",
    },
    "t03-v03": {
      publicId: "Backlogs_Sprints_Hands-on_practice_Video-compressed_sphzd0",
      url: "https://res.cloudinary.com/dxfzm62bv/video/upload/v1796917592/Backlogs_Sprints_Hands-on_practice_Video-compressed_sphzd0.mp4",
    },
    "t03-v04": {
      publicId: "Backlogs_Sprints_Project_recap_Video-compressed_vgdois",
      url: "https://res.cloudinary.com/dxfzm62bv/video/upload/v1796917598/Backlogs_Sprints_Project_recap_Video-compressed_vgdois.mp4",
    },
    "t04-v01": {
      publicId: "Reporting_Introduction_video-compressed_i3splj",
      url: "https://res.cloudinary.com/dxfzm62bv/video/upload/v1796917614/Reporting_Introduction_video-compressed_i3splj.mp4",
    },
    "t04-v02": {
      publicId: "Reporting_Core_concepts_Video-compressed_shabau",
      url: "https://res.cloudinary.com/dxfzm62bv/video/upload/v1796917605/Reporting_Core_concepts_Video-compressed_shabau.mp4",
    },
    "t04-v03": {
      publicId: "Reporting_Hands-on_practice_Video-compressed_twb05p",
      url: "https://res.cloudinary.com/dxfzm62bv/video/upload/v1796917606/Reporting_Hands-on_practice_Video-compressed_twb05p.mp4",
    },
    "t04-v04": {
      publicId: "Reporting___Project___recap_Video-compressed_emef1z",
      url: "https://res.cloudinary.com/dxfzm62bv/video/upload/v1796917607/Reporting___Project___recap_Video-compressed_emef1z.mp4",
    },
    "t05-v01": {
      publicId: "Team_Workflow_Introduction_Video-compressed_qbi8ea",
      url: "https://res.cloudinary.com/dxfzm62bv/video/upload/v1796917625/Team_Workflow_Introduction_Video-compressed_qbi8ea.mp4",
    },
    "t05-v02": {
      publicId: "Team_Workflow_Core_concepts_Video-compressed_efw3ba",
      url: "https://res.cloudinary.com/dxfzm62bv/video/upload/v1796917625/Team_Workflow_Core_concepts_Video-compressed_efw3ba.mp4",
    },
    "t05-v03": {
      publicId: "Team_Workflow_Hands-on_practice_Video-compressed_ynzlhx",
      url: "https://res.cloudinary.com/dxfzm62bv/video/upload/v1796917616/Team_Workflow_Hands-on_practice_Video-compressed_ynzlhx.mp4",
    },
    "t05-v04": {
      publicId: "Team_Workflow_Project_recap_Video-compressed_ndvxvs",
      url: "https://res.cloudinary.com/dxfzm62bv/video/upload/v1796917637/Team_Workflow_Project_recap_Video-compressed_ndvxvs.mp4",
    },
  },
  "seo-search-engine-optimization": {
    "t01-v01": {
      publicId: "SEO_Fundamentals_Introduction_Video-compressed_bevitn",
      url: "https://res.cloudinary.com/dzqn75ugc/video/upload/v1797158815/SEO_Fundamentals_Introduction_Video-compressed_bevitn.mp4",
    },
    "t01-v02": {
      publicId: "SEO_Fundamentals_Core_concepts_Video-compressed_nsco1c",
      url: "https://res.cloudinary.com/dzqn75ugc/video/upload/v1797158828/SEO_Fundamentals_Core_concepts_Video-compressed_nsco1c.mp4",
    },
    "t01-v03": {
      publicId: "SEO_Fundamentals_Hands_on_practice_Video-compressed_rhzfcz",
      url: "https://res.cloudinary.com/dzqn75ugc/video/upload/v1797158794/SEO_Fundamentals_Hands_on_practice_Video-compressed_rhzfcz.mp4",
    },
    "t01-v04": {
      publicId: "SEO_Fundamentals_Project_recap_Video-compressed_ijrnxv",
      url: "https://res.cloudinary.com/dzqn75ugc/video/upload/v1797158801/SEO_Fundamentals_Project_recap_Video-compressed_ijrnxv.mp4",
    },
    "t02-v01": {
      publicId: "Keyword_Research_Introduction_Video-compressed_povifa",
      url: "https://res.cloudinary.com/dzqn75ugc/video/upload/v1797158696/Keyword_Research_Introduction_Video-compressed_povifa.mp4",
    },
    "t02-v02": {
      publicId: "Keyword_Research_Core_concepts_Video-compressed_ga66u4",
      url: "https://res.cloudinary.com/dzqn75ugc/video/upload/v1797158707/Keyword_Research_Core_concepts_Video-compressed_ga66u4.mp4",
    },
    "t02-v03": {
      publicId: "Keyword_Research_Hands-on_practice_Video-compressed_gqjthu",
      url: "https://res.cloudinary.com/dzqn75ugc/video/upload/v1797158699/Keyword_Research_Hands-on_practice_Video-compressed_gqjthu.mp4",
    },
    "t02-v04": {
      publicId: "Keyword_Research_Project_recap_Video-compressed_fwx198",
      url: "https://res.cloudinary.com/dzqn75ugc/video/upload/v1797158702/Keyword_Research_Project_recap_Video-compressed_fwx198.mp4",
    },
    "t03-v01": {
      publicId: "On-Page_SEO_Introduction_vIDEO-compressed_ilw1du",
      url: "https://res.cloudinary.com/dzqn75ugc/video/upload/v1797158809/On-Page_SEO_Introduction_vIDEO-compressed_ilw1du.mp4",
    },
    "t03-v02": {
      publicId: "On-Page_SEO_Core_concepts_Video-compressed_cvdcxx",
      url: "https://res.cloudinary.com/dzqn75ugc/video/upload/v1797158780/On-Page_SEO_Core_concepts_Video-compressed_cvdcxx.mp4",
    },
    "t03-v03": {
      publicId: "On-Page_SEO_Hands-on_practice_Video-compressed_s1txud",
      url: "https://res.cloudinary.com/dzqn75ugc/video/upload/v1797158789/On-Page_SEO_Hands-on_practice_Video-compressed_s1txud.mp4",
    },
    "t03-v04": {
      publicId: "On-Page_SEO_Project_recap_Video-compressed_z8iqcc",
      url: "https://res.cloudinary.com/dzqn75ugc/video/upload/v1797158796/On-Page_SEO_Project_recap_Video-compressed_z8iqcc.mp4",
    },
    "t04-v01": {
      publicId: "Technical_SEO_Introduction_Video-compressed_zboh0o",
      url: "https://res.cloudinary.com/dzqn75ugc/video/upload/v1797158800/Technical_SEO_Introduction_Video-compressed_zboh0o.mp4",
    },
    "t04-v02": {
      publicId: "Technical_SEO_Core_concepts_Video-compressed_nuip4f",
      url: "https://res.cloudinary.com/dzqn75ugc/video/upload/v1797158810/Technical_SEO_Core_concepts_Video-compressed_nuip4f.mp4",
    },
    "t04-v03": {
      publicId: "Technical_SEO_Hands-on_practice_Video-compressed_dnudqh",
      url: "https://res.cloudinary.com/dzqn75ugc/video/upload/v1797158814/Technical_SEO_Hands-on_practice_Video-compressed_dnudqh.mp4",
    },
    "t04-v04": {
      publicId: "Technical_SEO_Project_recap_Video-compressed_pd26yp",
      url: "https://res.cloudinary.com/dzqn75ugc/video/upload/v1797158821/Technical_SEO_Project_recap_Video-compressed_pd26yp.mp4",
    },
    "t05-v01": {
      publicId: "Link_Building_Introduction_video-compressed_o5smet",
      url: "https://res.cloudinary.com/dzqn75ugc/video/upload/v1797158728/Link_Building_Introduction_video-compressed_o5smet.mp4",
    },
    "t05-v02": {
      publicId: "Link_Building_Core_concepts_Video-compressed_hitwbh",
      url: "https://res.cloudinary.com/dzqn75ugc/video/upload/v1797158696/Link_Building_Core_concepts_Video-compressed_hitwbh.mp4",
    },
    "t05-v03": {
      publicId: "Link_Building_Hands-on_practice_video-compressed_aqwad7",
      url: "https://res.cloudinary.com/dzqn75ugc/video/upload/v1797158694/Link_Building_Hands-on_practice_video-compressed_aqwad7.mp4",
    },
    "t05-v04": {
      publicId: "Link_Building_Project_recap_Video-compressed_ipjil9",
      url: "https://res.cloudinary.com/dzqn75ugc/video/upload/v1797158790/Link_Building_Project_recap_Video-compressed_ipjil9.mp4",
    },
  },
  "sem-search-engine-marketing": {
    "t01-v01": {
      publicId: "Google_Ads_Setup_Introduction_Video-compressed_jxavs7",
      url: "https://res.cloudinary.com/dzqn75ugc/video/upload/v1797158607/Google_Ads_Setup_Introduction_Video-compressed_jxavs7.mp4",
    },
    "t01-v02": {
      publicId: "Google_Ads_Setup_Core_concepts_Video-compressed_h1xfve",
      url: "https://res.cloudinary.com/dzqn75ugc/video/upload/v1797158617/Google_Ads_Setup_Core_concepts_Video-compressed_h1xfve.mp4",
    },
    "t01-v03": {
      publicId: "Google_Ads_Setup_Hands-on_practice_Video-compressed_qkd16g",
      url: "https://res.cloudinary.com/dzqn75ugc/video/upload/v1797158602/Google_Ads_Setup_Hands-on_practice_Video-compressed_qkd16g.mp4",
    },
    "t01-v04": {
      publicId: "Google_Ads_Setup_Project_recap_Video-compressed_yzlzxo",
      url: "https://res.cloudinary.com/dzqn75ugc/video/upload/v1797158599/Google_Ads_Setup_Project_recap_Video-compressed_yzlzxo.mp4",
    },
    "t02-v01": {
      publicId: "Keyword_Bidding_Introduction_Video-compressed_regcty",
      url: "https://res.cloudinary.com/dzqn75ugc/video/upload/v1797158612/Keyword_Bidding_Introduction_Video-compressed_regcty.mp4",
    },
    "t02-v02": {
      publicId: "Keyword_Bidding_Core_concepts_Video-compressed_ycisgk",
      url: "https://res.cloudinary.com/dzqn75ugc/video/upload/v1797158610/Keyword_Bidding_Core_concepts_Video-compressed_ycisgk.mp4",
    },
    "t02-v03": {
      publicId: "Keyword_Bidding_Hands-on_practice_Video-compressed_dbb01t",
      url: "https://res.cloudinary.com/dzqn75ugc/video/upload/v1797158619/Keyword_Bidding_Hands-on_practice_Video-compressed_dbb01t.mp4",
    },
    "t02-v04": {
      publicId: "Keyword_Bidding_Project_recap_Video-compressed_sja8l5",
      url: "https://res.cloudinary.com/dzqn75ugc/video/upload/v1797158622/Keyword_Bidding_Project_recap_Video-compressed_sja8l5.mp4",
    },
    "t03-v01": {
      publicId: "Ad_Copy_Introduction_video-compressed_u63csq",
      url: "https://res.cloudinary.com/dzqn75ugc/video/upload/v1797158604/Ad_Copy_Introduction_video-compressed_u63csq.mp4",
    },
    "t03-v02": {
      publicId: "Ad_Copy_Core_concepts_video-compressed_azeu6h",
      url: "https://res.cloudinary.com/dzqn75ugc/video/upload/v1797158643/Ad_Copy_Core_concepts_video-compressed_azeu6h.mp4",
    },
    "t03-v03": {
      publicId: "Ad_Copy_Hands-on_practice_Video-compressed_p252fv",
      url: "https://res.cloudinary.com/dzqn75ugc/video/upload/v1797158594/Ad_Copy_Hands-on_practice_Video-compressed_p252fv.mp4",
    },
    "t03-v04": {
      publicId: "Ad_Copy_Project_recap_Video-compressed_hnoi4a",
      url: "https://res.cloudinary.com/dzqn75ugc/video/upload/v1797158587/Ad_Copy_Project_recap_Video-compressed_hnoi4a.mp4",
    },
    "t04-v01": {
      publicId: "Landing_Pages_Introduction_Video-compressed_lpo1tg",
      url: "https://res.cloudinary.com/dzqn75ugc/video/upload/v1797158631/Landing_Pages_Introduction_Video-compressed_lpo1tg.mp4",
    },
    "t04-v02": {
      publicId: "Landing_Pages_Core_concepts_video-compressed_vx7a2z",
      url: "https://res.cloudinary.com/dzqn75ugc/video/upload/v1797158622/Landing_Pages_Core_concepts_video-compressed_vx7a2z.mp4",
    },
    "t04-v03": {
      publicId: "Landing_Pages_Hands-on_practice_video-compressed_exhjqr",
      url: "https://res.cloudinary.com/dzqn75ugc/video/upload/v1797158626/Landing_Pages_Hands-on_practice_video-compressed_exhjqr.mp4",
    },
    "t04-v04": {
      publicId: "Landing_Pages_Project_recap_Video-compressed_vvhq7w",
      url: "https://res.cloudinary.com/dzqn75ugc/video/upload/v1797158626/Landing_Pages_Project_recap_Video-compressed_vvhq7w.mp4",
    },
    "t05-v01": {
      publicId: "ROI_Optimisation_Introduction_Video-compressed_amrjws",
      url: "https://res.cloudinary.com/dzqn75ugc/video/upload/v1797158632/ROI_Optimisation_Introduction_Video-compressed_amrjws.mp4",
    },
    "t05-v02": {
      publicId: "ROI_Optimisation_Core_concepts_Video-compressed_pg6gvp",
      url: "https://res.cloudinary.com/dzqn75ugc/video/upload/v1797158629/ROI_Optimisation_Core_concepts_Video-compressed_pg6gvp.mp4",
    },
    "t05-v03": {
      publicId: "ROI_Optimisation_Hands-on_practice_Video-compressed_xjxoyv",
      url: "https://res.cloudinary.com/dzqn75ugc/video/upload/v1797158637/ROI_Optimisation_Hands-on_practice_Video-compressed_xjxoyv.mp4",
    },
    "t05-v04": {
      publicId: "ROI_Optimisation_Project_recap_Video-compressed_mcryed",
      url: "https://res.cloudinary.com/dzqn75ugc/video/upload/v1797158635/ROI_Optimisation_Project_recap_Video-compressed_mcryed.mp4",
    },
  },
  "smm-social-media-marketing": {
    "t01-v01": {
      publicId: "Platform_Strategy_Introduction_Video-compressed_uoj441",
      url: "https://res.cloudinary.com/dzqn75ugc/video/upload/v1797159086/Platform_Strategy_Introduction_Video-compressed_uoj441.mp4",
    },
    "t01-v02": {
      publicId: "Platform_Strategy_Core_concepts_Video-compressed_rhieb7",
      url: "https://res.cloudinary.com/dzqn75ugc/video/upload/v1797159086/Platform_Strategy_Core_concepts_Video-compressed_rhieb7.mp4",
    },
    "t01-v03": {
      publicId: "Platform_Strategy_Hands-on_practice_video-compressed_smfjjq",
      url: "https://res.cloudinary.com/dzqn75ugc/video/upload/v1797159073/Platform_Strategy_Hands-on_practice_video-compressed_smfjjq.mp4",
    },
    "t01-v04": {
      publicId: "Platform_Strategy_Project_recap_Video-compressed_m7v3vv",
      url: "https://res.cloudinary.com/dzqn75ugc/video/upload/v1797159100/Platform_Strategy_Project_recap_Video-compressed_m7v3vv.mp4",
    },
    "t02-v01": {
      publicId: "Content_Calendar_Introduction_Video-compressed_pgkciv",
      url: "https://res.cloudinary.com/dzqn75ugc/video/upload/v1797159046/Content_Calendar_Introduction_Video-compressed_pgkciv.mp4",
    },
    "t02-v02": {
      publicId: "Content_Calendar_Core_concepts_Video-compressed_ulycas",
      url: "https://res.cloudinary.com/dzqn75ugc/video/upload/v1797159039/Content_Calendar_Core_concepts_Video-compressed_ulycas.mp4",
    },
    "t02-v03": {
      publicId: "Content_Calendar_Hands-on_practice_Video.mp4-compressed_pyhonz",
      url: "https://res.cloudinary.com/dzqn75ugc/video/upload/v1797159040/Content_Calendar_Hands-on_practice_Video.mp4-compressed_pyhonz.mp4",
    },
    "t02-v04": {
      publicId: "Content_Calendar_Project_recap_Video-compressed_sz1fbe",
      url: "https://res.cloudinary.com/dzqn75ugc/video/upload/v1797159053/Content_Calendar_Project_recap_Video-compressed_sz1fbe.mp4",
    },
    "t03-v01": {
      publicId: "Paid_Social_Introduction_Video-compressed_ufewry",
      url: "https://res.cloudinary.com/dzqn75ugc/video/upload/v1797159086/Paid_Social_Introduction_Video-compressed_ufewry.mp4",
    },
    "t03-v02": {
      publicId: "Paid_Social_Core_concepts_Video-compressed_f3iadw",
      url: "https://res.cloudinary.com/dzqn75ugc/video/upload/v1797159071/Paid_Social_Core_concepts_Video-compressed_f3iadw.mp4",
    },
    "t03-v03": {
      publicId: "Paid_Social_Hands-on_practice_Video-compressed_luzxgn",
      url: "https://res.cloudinary.com/dzqn75ugc/video/upload/v1797159061/Paid_Social_Hands-on_practice_Video-compressed_luzxgn.mp4",
    },
    "t03-v04": {
      publicId: "Paid_Social_Project_recap_Video-compressed_fpmrw4",
      url: "https://res.cloudinary.com/dzqn75ugc/video/upload/v1797159080/Paid_Social_Project_recap_Video-compressed_fpmrw4.mp4",
    },
    "t04-v01": {
      publicId: "Analytics_Introduction_Video-compressed_ivq11v",
      url: "https://res.cloudinary.com/dzqn75ugc/video/upload/v1797159049/Analytics_Introduction_Video-compressed_ivq11v.mp4",
    },
    "t04-v02": {
      publicId: "Analytics_Core_concepts_Video-compressed_utqvzr",
      url: "https://res.cloudinary.com/dzqn75ugc/video/upload/v1797159034/Analytics_Core_concepts_Video-compressed_utqvzr.mp4",
    },
    "t04-v03": {
      publicId: "Analytics_Hands-on_practice_video-compressed_nomlvy",
      url: "https://res.cloudinary.com/dzqn75ugc/video/upload/v1797159051/Analytics_Hands-on_practice_video-compressed_nomlvy.mp4",
    },
    "t04-v04": {
      publicId: "Analytics_Project_recap_Video-compressed_vlqr5a",
      url: "https://res.cloudinary.com/dzqn75ugc/video/upload/v1797159061/Analytics_Project_recap_Video-compressed_vlqr5a.mp4",
    },
    "t05-v01": {
      publicId: "Influencer_Marketing_Introduction_Video-compressed_gc0p9u",
      url: "https://res.cloudinary.com/dzqn75ugc/video/upload/v1797159061/Influencer_Marketing_Introduction_Video-compressed_gc0p9u.mp4",
    },
    "t05-v02": {
      publicId: "Influencer_Marketing_Core_concepts_Video-compressed_ajzw7i",
      url: "https://res.cloudinary.com/dzqn75ugc/video/upload/v1797159066/Influencer_Marketing_Core_concepts_Video-compressed_ajzw7i.mp4",
    },
    "t05-v03": {
      publicId: "Influencer_Marketing_Hands-on_practice_Video-compressed_cdecda",
      url: "https://res.cloudinary.com/dzqn75ugc/video/upload/v1797159075/Influencer_Marketing_Hands-on_practice_Video-compressed_cdecda.mp4",
    },
    "t05-v04": {
      publicId: "Influencer_Marketing_Project_recap_Video-compressed_n2mhio",
      url: "https://res.cloudinary.com/dzqn75ugc/video/upload/v1797159067/Influencer_Marketing_Project_recap_Video-compressed_n2mhio.mp4",
    },
  },
  "smo-social-media-optimization": {
    "t01-v01": {
      publicId: "Profile_Optimisation__Introduction_Video-compressed_s8m98i",
      url: "https://res.cloudinary.com/dzqn75ugc/video/upload/v1797159253/Profile_Optimisation__Introduction_Video-compressed_s8m98i.mp4",
    },
    "t01-v02": {
      publicId: "Profile_Optimisation__Core_concepts_Video-compressed_vlxmbz",
      url: "https://res.cloudinary.com/dzqn75ugc/video/upload/v1797159238/Profile_Optimisation__Core_concepts_Video-compressed_vlxmbz.mp4",
    },
    "t01-v03": {
      publicId: "Profile_Optimisation_Hands-on_practice_video-compressed_fc1u9y",
      url: "https://res.cloudinary.com/dzqn75ugc/video/upload/v1797159232/Profile_Optimisation_Hands-on_practice_video-compressed_fc1u9y.mp4",
    },
    "t01-v04": {
      publicId: "Profile_Optimisation_Project_recap_Video-compressed_sxq7mp",
      url: "https://res.cloudinary.com/dzqn75ugc/video/upload/v1797159244/Profile_Optimisation_Project_recap_Video-compressed_sxq7mp.mp4",
    },
    "t02-v01": {
      publicId: "Hashtag_Strategy_Introduction_Video-compressed_sqbyxj",
      url: "https://res.cloudinary.com/dzqn75ugc/video/upload/v1797159240/Hashtag_Strategy_Introduction_Video-compressed_sqbyxj.mp4",
    },
    "t02-v02": {
      publicId: "Hashtag_Strategy_Core_concepts_Video-compressed_rnixho",
      url: "https://res.cloudinary.com/dzqn75ugc/video/upload/v1797159233/Hashtag_Strategy_Core_concepts_Video-compressed_rnixho.mp4",
    },
    "t02-v03": {
      publicId: "Hashtag_Strategy_Hands-on_practice_Video-compressed_fmly7z",
      url: "https://res.cloudinary.com/dzqn75ugc/video/upload/v1797159222/Hashtag_Strategy_Hands-on_practice_Video-compressed_fmly7z.mp4",
    },
    "t02-v04": {
      publicId: "Hashtag_Strategy_Project_recap_Video-compressed_vouyig",
      url: "https://res.cloudinary.com/dzqn75ugc/video/upload/v1797159247/Hashtag_Strategy_Project_recap_Video-compressed_vouyig.mp4",
    },
    "t03-v01": {
      publicId: "Engagement_Tactics_Introduction_Video-compressed_pvjta0",
      url: "https://res.cloudinary.com/dzqn75ugc/video/upload/v1797159229/Engagement_Tactics_Introduction_Video-compressed_pvjta0.mp4",
    },
    "t03-v02": {
      publicId: "Engagement_Tactics_Core_concepts_Video-compressed_mez94m",
      url: "https://res.cloudinary.com/dzqn75ugc/video/upload/v1797159229/Engagement_Tactics_Core_concepts_Video-compressed_mez94m.mp4",
    },
    "t03-v03": {
      publicId: "Engagement_Tactics_Hands-on_practice_Video-compressed_javtzz",
      url: "https://res.cloudinary.com/dzqn75ugc/video/upload/v1797159224/Engagement_Tactics_Hands-on_practice_Video-compressed_javtzz.mp4",
    },
    "t03-v04": {
      publicId: "Engagement_Tactics_Project_recap_Video-compressed_dudnvu",
      url: "https://res.cloudinary.com/dzqn75ugc/video/upload/v1797159237/Engagement_Tactics_Project_recap_Video-compressed_dudnvu.mp4",
    },
    "t04-v01": {
      publicId: "Community_Building_Introduction_Video-compressed_s1vfwe",
      url: "https://res.cloudinary.com/dzqn75ugc/video/upload/v1797159209/Community_Building_Introduction_Video-compressed_s1vfwe.mp4",
    },
    "t04-v02": {
      publicId: "Community_Building_Core_concepts_Video-compressed_wdvdgp",
      url: "https://res.cloudinary.com/dzqn75ugc/video/upload/v1797159190/Community_Building_Core_concepts_Video-compressed_wdvdgp.mp4",
    },
    "t04-v03": {
      publicId: "Community_Building_Hands-on_practice_Video-compressed_pty1w7",
      url: "https://res.cloudinary.com/dzqn75ugc/video/upload/v1797159253/Community_Building_Hands-on_practice_Video-compressed_pty1w7.mp4",
    },
    "t04-v04": {
      publicId: "Community_Building_Project_recap_Video-compressed_fbrwrf",
      url: "https://res.cloudinary.com/dzqn75ugc/video/upload/v1797159208/Community_Building_Project_recap_Video-compressed_fbrwrf.mp4",
    },
    "t05-v01": {
      publicId: "Analytics_Introduction_Video-compressed_etgwsh",
      url: "https://res.cloudinary.com/dzqn75ugc/video/upload/v1797159199/Analytics_Introduction_Video-compressed_etgwsh.mp4",
    },
    "t05-v02": {
      publicId: "Analytics_Core_concepts_Video-compressed_zce7u7",
      url: "https://res.cloudinary.com/dzqn75ugc/video/upload/v1797159221/Analytics_Core_concepts_Video-compressed_zce7u7.mp4",
    },
    "t05-v03": {
      publicId: "Analytics-_Hands_on_practice-compressed_t4y6ea",
      url: "https://res.cloudinary.com/dzqn75ugc/video/upload/v1797159203/Analytics-_Hands_on_practice-compressed_t4y6ea.mp4",
    },
    "t05-v04": {
      publicId: "Analytics_Project_recap_Video-compressed_xtdlof",
      url: "https://res.cloudinary.com/dzqn75ugc/video/upload/v1797159206/Analytics_Project_recap_Video-compressed_xtdlof.mp4",
    },
  },
  "google-webmaster-search-console": {
    "t01-v01": {
      publicId: "GSC_Overview_Introduction_Video-compressed_vipcjm",
      url: "https://res.cloudinary.com/dzqn75ugc/video/upload/v1797158411/GSC_Overview_Introduction_Video-compressed_vipcjm.mp4",
    },
    "t01-v02": {
      publicId: "GSC_Overview_Core_concepts_Video-compressed_rdy112",
      url: "https://res.cloudinary.com/dzqn75ugc/video/upload/v1797158386/GSC_Overview_Core_concepts_Video-compressed_rdy112.mp4",
    },
    "t01-v03": {
      publicId: "GSC_Overview_Hands-on_practice_video-compressed_setrvb",
      url: "https://res.cloudinary.com/dzqn75ugc/video/upload/v1797158387/GSC_Overview_Hands-on_practice_video-compressed_setrvb.mp4",
    },
    "t01-v04": {
      publicId: "GSC_Overview_Project_recap_Video-compressed_p2cfgf",
      url: "https://res.cloudinary.com/dzqn75ugc/video/upload/v1797158382/GSC_Overview_Project_recap_Video-compressed_p2cfgf.mp4",
    },
    "t02-v01": {
      publicId: "Performance_Reports_Introduction_Video-compressed_t2lorn",
      url: "https://res.cloudinary.com/dzqn75ugc/video/upload/v1797158465/Performance_Reports_Introduction_Video-compressed_t2lorn.mp4",
    },
    "t02-v02": {
      publicId: "Performance_Reports_Core_concepts_Video-compressed_jvglgb",
      url: "https://res.cloudinary.com/dzqn75ugc/video/upload/v1797158467/Performance_Reports_Core_concepts_Video-compressed_jvglgb.mp4",
    },
    "t02-v03": {
      publicId: "Performance_Reports_Hands-on_practice_Video-compressed_ijbteb",
      url: "https://res.cloudinary.com/dzqn75ugc/video/upload/v1797158485/Performance_Reports_Hands-on_practice_Video-compressed_ijbteb.mp4",
    },
    "t02-v04": {
      publicId: "Performance_Reports_Project_recap_Video-compressed_jbydr2",
      url: "https://res.cloudinary.com/dzqn75ugc/video/upload/v1797158479/Performance_Reports_Project_recap_Video-compressed_jbydr2.mp4",
    },
    "t03-v01": {
      publicId: "Index_Coverage_Introduction_Video-compressed_lrqw2h",
      url: "https://res.cloudinary.com/dzqn75ugc/video/upload/v1797158459/Index_Coverage_Introduction_Video-compressed_lrqw2h.mp4",
    },
    "t03-v02": {
      publicId: "Index_Coverage_Core_concepts_Video-compressed_qhs9dn",
      url: "https://res.cloudinary.com/dzqn75ugc/video/upload/v1797158398/Index_Coverage_Core_concepts_Video-compressed_qhs9dn.mp4",
    },
    "t03-v03": {
      publicId: "Index_Coverage_Hands-on_practice_Video-compressed_iocoip",
      url: "https://res.cloudinary.com/dzqn75ugc/video/upload/v1797158456/Index_Coverage_Hands-on_practice_Video-compressed_iocoip.mp4",
    },
    "t03-v04": {
      publicId: "Index_Coverage_Project_recap_Video-compressed_ax8pmc",
      url: "https://res.cloudinary.com/dzqn75ugc/video/upload/v1797158480/Index_Coverage_Project_recap_Video-compressed_ax8pmc.mp4",
    },
    "t04-v01": {
      publicId: "Core_Web_Vitals_Introduction_Video-compressed_onusqm",
      url: "https://res.cloudinary.com/dzqn75ugc/video/upload/v1797158369/Core_Web_Vitals_Introduction_Video-compressed_onusqm.mp4",
    },
    "t04-v02": {
      publicId: "Core_Web_Vitals_Core_concepts_Video-compressed_vhmg76",
      url: "https://res.cloudinary.com/dzqn75ugc/video/upload/v1797158388/Core_Web_Vitals_Core_concepts_Video-compressed_vhmg76.mp4",
    },
    "t04-v03": {
      publicId: "Core_Web_Vitals_Hands-on_practice_Video-compressed_hufc7z",
      url: "https://res.cloudinary.com/dzqn75ugc/video/upload/v1797158380/Core_Web_Vitals_Hands-on_practice_Video-compressed_hufc7z.mp4",
    },
    "t04-v04": {
      publicId: "Core_Web_Vitals_Project_recap_Video-compressed_xuu9xm",
      url: "https://res.cloudinary.com/dzqn75ugc/video/upload/v1797158389/Core_Web_Vitals_Project_recap_Video-compressed_xuu9xm.mp4",
    },
    "t05-v01": {
      publicId: "Sitemaps_Robots_Introduction_Video-compressed_tfep6t",
      url: "https://res.cloudinary.com/dzqn75ugc/video/upload/v1797158480/Sitemaps_Robots_Introduction_Video-compressed_tfep6t.mp4",
    },
    "t05-v02": {
      publicId: "Sitemaps_Robots_Core_concepts_Video-compressed_y04mun",
      url: "https://res.cloudinary.com/dzqn75ugc/video/upload/v1797158511/Sitemaps_Robots_Core_concepts_Video-compressed_y04mun.mp4",
    },
    "t05-v03": {
      publicId: "Sitemaps_Robots_Hands-on_practice_Video-compressed_tvnda8",
      url: "https://res.cloudinary.com/dzqn75ugc/video/upload/v1797158482/Sitemaps_Robots_Hands-on_practice_Video-compressed_tvnda8.mp4",
    },
    "t05-v04": {
      publicId: "Sitemaps_Robots_Project_recap_Video-compressed_cnjqvn",
      url: "https://res.cloudinary.com/dzqn75ugc/video/upload/v1797158481/Sitemaps_Robots_Project_recap_Video-compressed_cnjqvn.mp4",
    },
  },
  "ai-tools-in-digital-marketing": {
    "t01-v01": {
      publicId: "AI_for_Content_Introduction_Video-compressed_mpdkx3",
      url: "https://res.cloudinary.com/dzqn75ugc/video/upload/v1797158170/AI_for_Content_Introduction_Video-compressed_mpdkx3.mp4",
    },
    "t01-v02": {
      publicId: "AI_for_Content_Core_concepts_Video-compressed_zasynj",
      url: "https://res.cloudinary.com/dzqn75ugc/video/upload/v1797158186/AI_for_Content_Core_concepts_Video-compressed_zasynj.mp4",
    },
    "t01-v03": {
      publicId: "AI_for_Content_Hands-on_practice_Video-compressed_j4mxwa",
      url: "https://res.cloudinary.com/dzqn75ugc/video/upload/v1797158170/AI_for_Content_Hands-on_practice_Video-compressed_j4mxwa.mp4",
    },
    "t01-v04": {
      publicId: "AI_for_Content_Project_recap_Video-compressed_nx1fog",
      url: "https://res.cloudinary.com/dzqn75ugc/video/upload/v1797158184/AI_for_Content_Project_recap_Video-compressed_nx1fog.mp4",
    },
    "t02-v01": {
      publicId: "AI_SEO_Tools_Introduction-compressed_veh5li",
      url: "https://res.cloudinary.com/dzqn75ugc/video/upload/v1797158194/AI_SEO_Tools_Introduction-compressed_veh5li.mp4",
    },
    "t02-v02": {
      publicId: "AI_SEO_Tools_Core_concepts_Video-compressed_eqhb41",
      url: "https://res.cloudinary.com/dzqn75ugc/video/upload/v1797158192/AI_SEO_Tools_Core_concepts_Video-compressed_eqhb41.mp4",
    },
    "t02-v03": {
      publicId: "AI_SEO_Tools_Hands-on_practice_Video-compressed_cwydpt",
      url: "https://res.cloudinary.com/dzqn75ugc/video/upload/v1797158178/AI_SEO_Tools_Hands-on_practice_Video-compressed_cwydpt.mp4",
    },
    "t02-v04": {
      publicId: "AI_SEO_Tools_Project_recap_Video-compressed_rzqvdq",
      url: "https://res.cloudinary.com/dzqn75ugc/video/upload/v1797158206/AI_SEO_Tools_Project_recap_Video-compressed_rzqvdq.mp4",
    },
    "t03-v01": {
      publicId: "AI_Ad_Creatives_Introduction_Video-compressed_trz6xm",
      url: "https://res.cloudinary.com/dzqn75ugc/video/upload/v1797158166/AI_Ad_Creatives_Introduction_Video-compressed_trz6xm.mp4",
    },
    "t03-v02": {
      publicId: "AI_Ad_Creatives_Core_Concept_Video-compressed_lrlkrr",
      url: "https://res.cloudinary.com/dzqn75ugc/video/upload/v1797158178/AI_Ad_Creatives_Core_Concept_Video-compressed_lrlkrr.mp4",
    },
    "t03-v03": {
      publicId: "AI_Ad_Creatives_Hands-on_practice_Video-compressed_ekbaas",
      url: "https://res.cloudinary.com/dzqn75ugc/video/upload/v1797158162/AI_Ad_Creatives_Hands-on_practice_Video-compressed_ekbaas.mp4",
    },
    "t03-v04": {
      publicId: "AI_Ad_Creatives_Project_recap_Video-compressed_lqvg9h",
      url: "https://res.cloudinary.com/dzqn75ugc/video/upload/v1797158167/AI_Ad_Creatives_Project_recap_Video-compressed_lqvg9h.mp4",
    },
    "t04-v01": {
      publicId: "Chatbot_Marketing_Introduction_Video-compressed_huchor",
      url: "https://res.cloudinary.com/dzqn75ugc/video/upload/v1797158214/Chatbot_Marketing_Introduction_Video-compressed_huchor.mp4",
    },
    "t04-v02": {
      publicId: "Chatbot_Marketing_Core_concepts_Video-compressed_qgil7x",
      url: "https://res.cloudinary.com/dzqn75ugc/video/upload/v1797158208/Chatbot_Marketing_Core_concepts_Video-compressed_qgil7x.mp4",
    },
    "t04-v03": {
      publicId: "Chatbot_Marketing_Hands-on_practice_Video-compressed_zqywe5",
      url: "https://res.cloudinary.com/dzqn75ugc/video/upload/v1797158202/Chatbot_Marketing_Hands-on_practice_Video-compressed_zqywe5.mp4",
    },
    "t04-v04": {
      publicId: "Chatbot_Marketing_Project_recap_Video-compressed_yynhsl",
      url: "https://res.cloudinary.com/dzqn75ugc/video/upload/v1797158215/Chatbot_Marketing_Project_recap_Video-compressed_yynhsl.mp4",
    },
    "t05-v01": {
      publicId: "Automation_Workflows_Introduction_Video-compressed_ep7v36",
      url: "https://res.cloudinary.com/dzqn75ugc/video/upload/v1797158195/Automation_Workflows_Introduction_Video-compressed_ep7v36.mp4",
    },
    "t05-v02": {
      publicId: "Automation_Workflows_Core_concepts_Video-compressed_zlvm9x",
      url: "https://res.cloudinary.com/dzqn75ugc/video/upload/v1797158207/Automation_Workflows_Core_concepts_Video-compressed_zlvm9x.mp4",
    },
    "t05-v03": {
      publicId: "Automation_Workflows_Hands-on_practice_Video-compressed_hiqpvr",
      url: "https://res.cloudinary.com/dzqn75ugc/video/upload/v1797158186/Automation_Workflows_Hands-on_practice_Video-compressed_hiqpvr.mp4",
    },
    "t05-v04": {
      publicId: "Automation_Workflows_Project_recap_Video-compressed_jaynpj",
      url: "https://res.cloudinary.com/dzqn75ugc/video/upload/v1797158212/Automation_Workflows_Project_recap_Video-compressed_jaynpj.mp4",
    },
  },
  "data-science": {
    "t01-v01": {
      publicId: "Data_Wrangling-introduction-compressed_nwczsr",
      url: "https://res.cloudinary.com/dxfzm62bv/video/upload/v1794501261/Data_Wrangling-introduction-compressed_nwczsr.mp4",
    },
    "t01-v02": {
      publicId: "Data_Wrangling__Assembly_Line-compressed_btrwdq",
      url: "https://res.cloudinary.com/dxfzm62bv/video/upload/v1794501216/Data_Wrangling__Assembly_Line-compressed_btrwdq.mp4",
    },
    "t01-v03": {
      publicId: "Data_Hidden_Engine-compressed_fcczyd",
      url: "https://res.cloudinary.com/dxfzm62bv/video/upload/v1794501280/Data_Hidden_Engine-compressed_fcczyd.mp4",
    },
    "t01-v04": {
      publicId: "data-wrangling-project-and-recap-video_overview-compressed_x6obed",
      url: "https://res.cloudinary.com/dxfzm62bv/video/upload/v1794501230/data-wrangling-project-and-recap-video_overview-compressed_x6obed.mp4",
    },
    "t02-v01": {
      publicId: "Data_Detective_s_EDA_Guide-compressed_iueg2e",
      url: "https://res.cloudinary.com/dxfzm62bv/video/upload/v1794501276/Data_Detective_s_EDA_Guide-compressed_iueg2e.mp4",
    },
    "t02-v02": {
      publicId: "EDA-Core_Concept_video-compressed_uudbsk",
      url: "https://res.cloudinary.com/dxfzm62bv/video/upload/v1794501271/EDA-Core_Concept_video-compressed_uudbsk.mp4",
    },
    "t02-v03": {
      publicId: "Hands-On_EDA_with_Python-compressed_yguyo8",
      url: "https://res.cloudinary.com/dxfzm62bv/video/upload/v1794501278/Hands-On_EDA_with_Python-compressed_yguyo8.mp4",
    },
    "t02-v04": {
      publicId: "EDA-project_and_recap_video-compressed_gfhr6u",
      url: "https://res.cloudinary.com/dxfzm62bv/video/upload/v1794501261/EDA-project_and_recap_video-compressed_gfhr6u.mp4",
    },
    "t03-v01": {
      publicId: "ML-models_intro_video-compressed_xov8do",
      url: "https://res.cloudinary.com/dxfzm62bv/video/upload/v1794501286/ML-models_intro_video-compressed_xov8do.mp4",
    },
    "t03-v02": {
      publicId: "ML_model_-_Core_concept_Video-compressed_msz9hd",
      url: "https://res.cloudinary.com/dxfzm62bv/video/upload/v1794501277/ML_model_-_Core_concept_Video-compressed_msz9hd.mp4",
    },
    "t03-v03": {
      publicId: "ml-models-hands-on-practice-video-compressed_gsfhmo",
      url: "https://res.cloudinary.com/dxfzm62bv/video/upload/v1794501278/ml-models-hands-on-practice-video-compressed_gsfhmo.mp4",
    },
    "t03-v04": {
      publicId: "The_ML_Project_and_recap_video-compressed_ernboy",
      url: "https://res.cloudinary.com/dxfzm62bv/video/upload/v1794501268/The_ML_Project_and_recap_video-compressed_ernboy.mp4",
    },
    "t04-v01": {
      publicId: "Feature_Engineering_intro_video-compressed_gwnb7d",
      url: "https://res.cloudinary.com/dxfzm62bv/video/upload/v1794501299/Feature_Engineering_intro_video-compressed_gwnb7d.mp4",
    },
    "t04-v02": {
      publicId: "Feature_EngineFeature_Engineering-core_conceptering_project_and_recap-compressed_e7auxt",
      url: "https://res.cloudinary.com/dxfzm62bv/video/upload/v1794501275/Feature_EngineFeature_Engineering-core_conceptering_project_and_recap-compressed_e7auxt.mp4",
    },
    "t04-v03": {
      publicId: "Feature_Engineering_hands_on_practice_video-compressed_rvyd5t",
      url: "https://res.cloudinary.com/dxfzm62bv/video/upload/v1794501274/Feature_Engineering_hands_on_practice_video-compressed_rvyd5t.mp4",
    },
    "t04-v04": {
      publicId: "Feature_Engineering_project_and_recap-compressed_syoddk",
      url: "https://res.cloudinary.com/dxfzm62bv/video/upload/v1794501272/Feature_Engineering_project_and_recap-compressed_syoddk.mp4",
    },
    "t05-v01": {
      publicId: "Deployment_Intro_video-compressed_m7lvdk",
      url: "https://res.cloudinary.com/dxfzm62bv/video/upload/v1794501266/Deployment_Intro_video-compressed_m7lvdk.mp4",
    },
    "t05-v02": {
      publicId: "Modern_Deployment_core_videos-compressed_smpvpy",
      url: "https://res.cloudinary.com/dxfzm62bv/video/upload/v1794501258/Modern_Deployment_core_videos-compressed_smpvpy.mp4",
    },
    "t05-v03": {
      publicId: "Deployment_hands_on_practice_video-compressed_us5y4j",
      url: "https://res.cloudinary.com/dxfzm62bv/video/upload/v1794501253/Deployment_hands_on_practice_video-compressed_us5y4j.mp4",
    },
    "t05-v04": {
      publicId: "deployment-hands-on-practice-video-1-compressed_f0pwnv",
      url: "https://res.cloudinary.com/dxfzm62bv/video/upload/v1794501269/deployment-hands-on-practice-video-1-compressed_f0pwnv.mp4",
    },
  },
  "mern-stack-development": {
    "t01-v01": {
      publicId: "React_Fundamentals-compressed_fwbna2",
      url: "https://res.cloudinary.com/dxfzm62bv/video/upload/v1794556174/React_Fundamentals-compressed_fwbna2.mp4",
    },
    "t01-v02": {
      publicId: "React_Fundamentals_Core_concepts-compressed_l1eihl",
      url: "https://res.cloudinary.com/dxfzm62bv/video/upload/v1794556161/React_Fundamentals_Core_concepts-compressed_l1eihl.mp4",
    },
    "t01-v03": {
      publicId: "React_Fundamentals_Hands-on_practice_video-compressed_tlzw1y",
      url: "https://res.cloudinary.com/dxfzm62bv/video/upload/v1794556176/React_Fundamentals_Hands-on_practice_video-compressed_tlzw1y.mp4",
    },
    "t01-v04": {
      publicId: "react-fundamentals-project-and-recap-video-compressed_ihhi8z",
      url: "https://res.cloudinary.com/dxfzm62bv/video/upload/v1794556180/react-fundamentals-project-and-recap-video-compressed_ihhi8z.mp4",
    },
    "t02-v01": {
      publicId: "node-express-introduction-video-compressed_qe7hpw",
      url: "https://res.cloudinary.com/dxfzm62bv/video/upload/v1794556195/node-express-introduction-video-compressed_qe7hpw.mp4",
    },
    "t02-v02": {
      publicId: "Node___Express_CORE_concept-compressed_wp9bp8",
      url: "https://res.cloudinary.com/dxfzm62bv/video/upload/v1794556201/Node___Express_CORE_concept-compressed_wp9bp8.mp4",
    },
    "t02-v03": {
      publicId: "node-express-hands-on-practice-video-compressed_svtppf",
      url: "https://res.cloudinary.com/dxfzm62bv/video/upload/v1794556199/node-express-hands-on-practice-video-compressed_svtppf.mp4",
    },
    "t02-v04": {
      publicId: "node-express-project-and-recap-video-compressed_sgtpkq",
      url: "https://res.cloudinary.com/dxfzm62bv/video/upload/v1794556192/node-express-project-and-recap-video-compressed_sgtpkq.mp4",
    },
    "t03-v01": {
      publicId: "MongoDB_CRUD_Introduction_video-compressed_x5js7t",
      url: "https://res.cloudinary.com/dxfzm62bv/video/upload/v1794556192/MongoDB_CRUD_Introduction_video-compressed_x5js7t.mp4",
    },
    "t03-v02": {
      publicId: "MongoDB_core_concept-compressed_cl5589",
      url: "https://res.cloudinary.com/dxfzm62bv/video/upload/v1794556195/MongoDB_core_concept-compressed_cl5589.mp4",
    },
    "t03-v03": {
      publicId: "MongoDB_CRUD_Hands-on_practice_video-compressed_p2mmnx",
      url: "https://res.cloudinary.com/dxfzm62bv/video/upload/v1794556206/MongoDB_CRUD_Hands-on_practice_video-compressed_p2mmnx.mp4",
    },
    "t03-v04": {
      publicId: "MongoDB_CRUD_Project_recap-video-compressed_ia1emw",
      url: "https://res.cloudinary.com/dxfzm62bv/video/upload/v1794556209/MongoDB_CRUD_Project_recap-video-compressed_ia1emw.mp4",
    },
    "t04-v01": {
      publicId: "MERN_Auth_introduction_video-compressed_tgw3xg",
      url: "https://res.cloudinary.com/dxfzm62bv/video/upload/v1794556222/MERN_Auth_introduction_video-compressed_tgw3xg.mp4",
    },
    "t04-v02": {
      publicId: "Auth___JWT_in_MERN_core_concept-compressed_c5ymal",
      url: "https://res.cloudinary.com/dxfzm62bv/video/upload/v1794556236/Auth___JWT_in_MERN_core_concept-compressed_c5ymal.mp4",
    },
    "t04-v03": {
      publicId: "Auth_JWT_Hands-on_practice_video-compressed_zj8dro",
      url: "https://res.cloudinary.com/dxfzm62bv/video/upload/v1794556219/Auth_JWT_Hands-on_practice_video-compressed_zj8dro.mp4",
    },
    "t04-v04": {
      publicId: "Auth_JWT_Project_recap_video-compressed_rsr3zm",
      url: "https://res.cloudinary.com/dxfzm62bv/video/upload/v1794556228/Auth_JWT_Project_recap_video-compressed_rsr3zm.mp4",
    },
    "t05-v01": {
      publicId: "Full-Stack_Project_Introduction_video-compressed_z0kyiy",
      url: "https://res.cloudinary.com/dxfzm62bv/video/upload/v1794556218/Full-Stack_Project_Introduction_video-compressed_z0kyiy.mp4",
    },
    "t05-v02": {
      publicId: "Full-Stack_Project_Core_concepts_video-compressed_ffriwl",
      url: "https://res.cloudinary.com/dxfzm62bv/video/upload/v1794556204/Full-Stack_Project_Core_concepts_video-compressed_ffriwl.mp4",
    },
    "t05-v03": {
      publicId: "Full-Stack_Project_Hands-on_practice-video-compressed_drozhk",
      url: "https://res.cloudinary.com/dxfzm62bv/video/upload/v1794556221/Full-Stack_Project_Hands-on_practice-video-compressed_drozhk.mp4",
    },
    "t05-v04": {
      publicId: "Full-Stack_Project_Project_recap_video_resources_video-compressed_rtxlgc",
      url: "https://res.cloudinary.com/dxfzm62bv/video/upload/v1794556213/Full-Stack_Project_Project_recap_video_resources_video-compressed_rtxlgc.mp4",
    },
  },
  "artificial-intelligence-fundamentals": {
    "t01-v01": {
      publicId: "Introduction_to_AI_Introduction_video-compressed_cjgidx",
      url: "https://res.cloudinary.com/dxfzm62bv/video/upload/v1796196605/Introduction_to_AI_Introduction_video-compressed_cjgidx.mp4",
    },
    "t01-v02": {
      publicId: "Introduction_to_AI_Core_concepts-videos-compressed_ewbyjt",
      url: "https://res.cloudinary.com/dxfzm62bv/video/upload/v1796196634/Introduction_to_AI_Core_concepts-videos-compressed_ewbyjt.mp4",
    },
    "t01-v03": {
      publicId: "Introduction_to_AI_Hands-on_practice-video-compressed_eoek5s",
      url: "https://res.cloudinary.com/dxfzm62bv/video/upload/v1796196636/Introduction_to_AI_Hands-on_practice-video-compressed_eoek5s.mp4",
    },
    "t01-v04": {
      publicId: "Introduction_to_AI_Project_recap_video-compressed_hxk0vy",
      url: "https://res.cloudinary.com/dxfzm62bv/video/upload/v1796196596/Introduction_to_AI_Project_recap_video-compressed_hxk0vy.mp4",
    },
    "t02-v01": {
      publicId: "Machine_Learning_Basics_INTRODUCTION_Video-compressed_nwqa0h",
      url: "https://res.cloudinary.com/dxfzm62bv/video/upload/v1796196617/Machine_Learning_Basics_INTRODUCTION_Video-compressed_nwqa0h.mp4",
    },
    "t02-v02": {
      publicId: "Machine_Learning_Basics_Core_concept_video-compressed_ii06l4",
      url: "https://res.cloudinary.com/dxfzm62bv/video/upload/v1796196602/Machine_Learning_Basics_Core_concept_video-compressed_ii06l4.mp4",
    },
    "t02-v03": {
      publicId: "Machine_Learning_Basics_video_Artificial_intelligence-compressed_tdqr46",
      url: "https://res.cloudinary.com/dxfzm62bv/video/upload/v1796196609/Machine_Learning_Basics_video_Artificial_intelligence-compressed_tdqr46.mp4",
    },
    "t02-v04": {
      publicId: "Machine_Learning_Basics_-_Project_and_Recap_videos_AI-compressed_gpolsr",
      url: "https://res.cloudinary.com/dxfzm62bv/video/upload/v1796196610/Machine_Learning_Basics_-_Project_and_Recap_videos_AI-compressed_gpolsr.mp4",
    },
    "t03-v01": {
      publicId: "Artificial_Neural_Networks_introduction_video-compressed_wgvgm0",
      url: "https://res.cloudinary.com/dxfzm62bv/video/upload/v1796196623/Artificial_Neural_Networks_introduction_video-compressed_wgvgm0.mp4",
    },
    "t03-v02": {
      publicId: "Neural_Networks_Core_concepts_Video-compressed_f6j7rr",
      url: "https://res.cloudinary.com/dxfzm62bv/video/upload/v1796196619/Neural_Networks_Core_concepts_Video-compressed_f6j7rr.mp4",
    },
    "t03-v03": {
      publicId: "Neural_Networks_Hands-on_practice_video-compressed_hrxzwz",
      url: "https://res.cloudinary.com/dxfzm62bv/video/upload/v1796196618/Neural_Networks_Hands-on_practice_video-compressed_hrxzwz.mp4",
    },
    "t03-v04": {
      publicId: "Neural_Networks_Project_recap_Video-compressed_lsivet",
      url: "https://res.cloudinary.com/dxfzm62bv/video/upload/v1796196627/Neural_Networks_Project_recap_Video-compressed_lsivet.mp4",
    },
    "t04-v01": {
      publicId: "NLP_Essentials_Introduction_videos-compressed_vlxgv4",
      url: "https://res.cloudinary.com/dxfzm62bv/video/upload/v1796196632/NLP_Essentials_Introduction_videos-compressed_vlxgv4.mp4",
    },
    "t04-v02": {
      publicId: "NLP_Essentials_Core_Concepts_videos-compressed_bxj5ln",
      url: "https://res.cloudinary.com/dxfzm62bv/video/upload/v1796196626/NLP_Essentials_Core_Concepts_videos-compressed_bxj5ln.mp4",
    },
    "t04-v03": {
      publicId: "NLP_Essentials_Hands_On_Practice_video-compressed_afoir1",
      url: "https://res.cloudinary.com/dxfzm62bv/video/upload/v1796196626/NLP_Essentials_Hands_On_Practice_video-compressed_afoir1.mp4",
    },
    "t04-v04": {
      publicId: "NLP_Essentials_Project_recap_video-compressed_wkee94",
      url: "https://res.cloudinary.com/dxfzm62bv/video/upload/v1796196633/NLP_Essentials_Project_recap_video-compressed_wkee94.mp4",
    },
    "t05-v01": {
      publicId: "Real_world_AI_Use_Cases_Introduction_video-compressed_nmashb",
      url: "https://res.cloudinary.com/dxfzm62bv/video/upload/v1796196631/Real_world_AI_Use_Cases_Introduction_video-compressed_nmashb.mp4",
    },
    "t05-v02": {
      publicId: "Real_world_AI_Use_Cases_Core_concepts_videos-compressed_cq6ta4",
      url: "https://res.cloudinary.com/dxfzm62bv/video/upload/v1796196634/Real_world_AI_Use_Cases_Core_concepts_videos-compressed_cq6ta4.mp4",
    },
    "t05-v03": {
      publicId: "Real-world_AI_Use_Cases_Hands-on_practice_video-compressed_nsthkg",
      url: "https://res.cloudinary.com/dxfzm62bv/video/upload/v1796196645/Real-world_AI_Use_Cases_Hands-on_practice_video-compressed_nsthkg.mp4",
    },
    "t05-v04": {
      publicId: "Real-world_AI_Use_Cases_Project_recap_Video-compressed_djt4qx",
      url: "https://res.cloudinary.com/dxfzm62bv/video/upload/v1796196646/Real-world_AI_Use_Cases_Project_recap_Video-compressed_djt4qx.mp4",
    },
  },
  "prompt-engineering": {
    "t01-v01": {
      publicId: "Prompt_Design_Techniques_Introduction_Video-compressed_f2cixw",
      url: "https://res.cloudinary.com/dxfzm62bv/video/upload/v1796196779/Prompt_Design_Techniques_Introduction_Video-compressed_f2cixw.mp4",
    },
    "t01-v02": {
      publicId: "Prompt_Design_Techniques_Core_concepts_Video-compressed_y8zfly",
      url: "https://res.cloudinary.com/dxfzm62bv/video/upload/v1796196779/Prompt_Design_Techniques_Core_concepts_Video-compressed_y8zfly.mp4",
    },
    "t01-v03": {
      publicId: "Prompt_Design_Techniques_Hands-on_practice_Video-compressed_rfwf3p",
      url: "https://res.cloudinary.com/dxfzm62bv/video/upload/v1796196781/Prompt_Design_Techniques_Hands-on_practice_Video-compressed_rfwf3p.mp4",
    },
    "t01-v04": {
      publicId: "Prompt_Design_Techniques_Project_recap_Video-compressed_jsjy02",
      url: "https://res.cloudinary.com/dxfzm62bv/video/upload/v1796196790/Prompt_Design_Techniques_Project_recap_Video-compressed_jsjy02.mp4",
    },
    "t02-v01": {
      publicId: "Working_with_AI_Tools_Introduction_Video-compressed_yhq0ys",
      url: "https://res.cloudinary.com/dxfzm62bv/video/upload/v1796196790/Working_with_AI_Tools_Introduction_Video-compressed_yhq0ys.mp4",
    },
    "t02-v02": {
      publicId: "Working_with_AI_Tools_Core_concepts_Video-compressed_zeeiof",
      url: "https://res.cloudinary.com/dxfzm62bv/video/upload/v1796196785/Working_with_AI_Tools_Core_concepts_Video-compressed_zeeiof.mp4",
    },
    "t02-v03": {
      publicId: "Working_with_AI_Tools_Hands-on_practice_Video-compressed_qbx2wp",
      url: "https://res.cloudinary.com/dxfzm62bv/video/upload/v1796196781/Working_with_AI_Tools_Hands-on_practice_Video-compressed_qbx2wp.mp4",
    },
    "t02-v04": {
      publicId: "Working_with_AI_Tools_Project_recap_Video-compressed_zzpm0t",
      url: "https://res.cloudinary.com/dxfzm62bv/video/upload/v1796196796/Working_with_AI_Tools_Project_recap_Video-compressed_zzpm0t.mp4",
    },
    "t03-v01": {
      publicId: "Chain-of-Thought_Introduction_Video-compressed_zpionf",
      url: "https://res.cloudinary.com/dxfzm62bv/video/upload/v1796196771/Chain-of-Thought_Introduction_Video-compressed_zpionf.mp4",
    },
    "t03-v02": {
      publicId: "Chain-of-Thought_Core_concepts_Video-compressed_mlrhwa",
      url: "https://res.cloudinary.com/dxfzm62bv/video/upload/v1796196764/Chain-of-Thought_Core_concepts_Video-compressed_mlrhwa.mp4",
    },
    "t03-v03": {
      publicId: "Chain_of_Thought_Hands_on_practice_Video-compressed_xodrv7",
      url: "https://res.cloudinary.com/dxfzm62bv/video/upload/v1796196753/Chain_of_Thought_Hands_on_practice_Video-compressed_xodrv7.mp4",
    },
    "t03-v04": {
      publicId: "Chain-of-Thought_Project_recap_Video-compressed_mekxvi",
      url: "https://res.cloudinary.com/dxfzm62bv/video/upload/v1796196770/Chain-of-Thought_Project_recap_Video-compressed_mekxvi.mp4",
    },
    "t04-v01": {
      publicId: "Few-Shot_Prompting_Introduction_Video-compressed_hw0qby",
      url: "https://res.cloudinary.com/dxfzm62bv/video/upload/v1796196768/Few-Shot_Prompting_Introduction_Video-compressed_hw0qby.mp4",
    },
    "t04-v02": {
      publicId: "Few-Shot_Prompting_Core_concepts_video_resources-compressed_tpqcog",
      url: "https://res.cloudinary.com/dxfzm62bv/video/upload/v1796196759/Few-Shot_Prompting_Core_concepts_video_resources-compressed_tpqcog.mp4",
    },
    "t04-v03": {
      publicId: "Few-Shot_Prompting_Hands-on_practice_Video-compressed_upvh56",
      url: "https://res.cloudinary.com/dxfzm62bv/video/upload/v1796196772/Few-Shot_Prompting_Hands-on_practice_Video-compressed_upvh56.mp4",
    },
    "t04-v04": {
      publicId: "Few-Shot_Prompting_Project_recap_Video-compressed_ifcuzt",
      url: "https://res.cloudinary.com/dxfzm62bv/video/upload/v1796196780/Few-Shot_Prompting_Project_recap_Video-compressed_ifcuzt.mp4",
    },
    "t05-v01": {
      publicId: "Advanced_Use_Cases_Introduction_Video-compressed_cta33u",
      url: "https://res.cloudinary.com/dxfzm62bv/video/upload/v1796196753/Advanced_Use_Cases_Introduction_Video-compressed_cta33u.mp4",
    },
    "t05-v02": {
      publicId: "Advanced_Use_Cases_Core_concepts_Video-compressed_fzoavr",
      url: "https://res.cloudinary.com/dxfzm62bv/video/upload/v1796196759/Advanced_Use_Cases_Core_concepts_Video-compressed_fzoavr.mp4",
    },
    "t05-v03": {
      publicId: "Advanced_Use_Cases_Hands-on_practice_Video-compressed_jhn37x",
      url: "https://res.cloudinary.com/dxfzm62bv/video/upload/v1796196765/Advanced_Use_Cases_Hands-on_practice_Video-compressed_jhn37x.mp4",
    },
    "t05-v04": {
      publicId: "Advanced_Use_Cases_Project_recap_Video-compressed_iuqpsa",
      url: "https://res.cloudinary.com/dxfzm62bv/video/upload/v1796196753/Advanced_Use_Cases_Project_recap_Video-compressed_iuqpsa.mp4",
    },
  },
  "8-best-ai-tools-for-productivity": {
    "t01-v01": {
      publicId: "Introduction_to_AI_Tools_Introduction_Video-compressed_kpvlvt",
      url: "https://res.cloudinary.com/dxfzm62bv/video/upload/v1796196443/Introduction_to_AI_Tools_Introduction_Video-compressed_kpvlvt.mp4",
    },
    "t01-v02": {
      publicId: "Introduction_to_AI_Tools_Core_concepts_video-compressed_wps6om",
      url: "https://res.cloudinary.com/dxfzm62bv/video/upload/v1796196441/Introduction_to_AI_Tools_Core_concepts_video-compressed_wps6om.mp4",
    },
    "t01-v03": {
      publicId: "Introduction_to_AI_Tools_Hands-on_practice_Video-compressed_xm7mno",
      url: "https://res.cloudinary.com/dxfzm62bv/video/upload/v1796196447/Introduction_to_AI_Tools_Hands-on_practice_Video-compressed_xm7mno.mp4",
    },
    "t01-v04": {
      publicId: "Introduction_to_AI_Tools_Project_recap_video-compressed_wpgpxo",
      url: "https://res.cloudinary.com/dxfzm62bv/video/upload/v1796196443/Introduction_to_AI_Tools_Project_recap_video-compressed_wpgpxo.mp4",
    },
    "t02-v01": {
      publicId: "Image_Video_AI_Introduction_Video-compressed_kymchx",
      url: "https://res.cloudinary.com/dxfzm62bv/video/upload/v1796196431/Image_Video_AI_Introduction_Video-compressed_kymchx.mp4",
    },
    "t02-v02": {
      publicId: "Image_Video_AI_Core_concepts_Video-compressed_r3dxrh",
      url: "https://res.cloudinary.com/dxfzm62bv/video/upload/v1796196445/Image_Video_AI_Core_concepts_Video-compressed_r3dxrh.mp4",
    },
    "t02-v03": {
      publicId: "Image_Video_AI_Hands-on_practice_Video-compressed_wt6rpg",
      url: "https://res.cloudinary.com/dxfzm62bv/video/upload/v1796196432/Image_Video_AI_Hands-on_practice_Video-compressed_wt6rpg.mp4",
    },
    "t02-v04": {
      publicId: "Image_Video_AI_Project_recap_Video-compressed_wouu3r",
      url: "https://res.cloudinary.com/dxfzm62bv/video/upload/v1796196439/Image_Video_AI_Project_recap_Video-compressed_wouu3r.mp4",
    },
    "t03-v01": {
      publicId: "Writing_Research_AI_Introduction_Video-compressed_zrejju",
      url: "https://res.cloudinary.com/dxfzm62bv/video/upload/v1796196462/Writing_Research_AI_Introduction_Video-compressed_zrejju.mp4",
    },
    "t03-v02": {
      publicId: "Writing_Research_AI_Core_concepts_Video-compressed_jsmofv",
      url: "https://res.cloudinary.com/dxfzm62bv/video/upload/v1796196452/Writing_Research_AI_Core_concepts_Video-compressed_jsmofv.mp4",
    },
    "t03-v03": {
      publicId: "Writing_Research_AI_Hands-on_practice_Video-compressed_a4sidj",
      url: "https://res.cloudinary.com/dxfzm62bv/video/upload/v1796196468/Writing_Research_AI_Hands-on_practice_Video-compressed_a4sidj.mp4",
    },
    "t03-v04": {
      publicId: "Writing_Research_AI_Project_recap_Video-compressed_t4pfqp",
      url: "https://res.cloudinary.com/dxfzm62bv/video/upload/v1796196462/Writing_Research_AI_Project_recap_Video-compressed_t4pfqp.mp4",
    },
    "t04-v01": {
      publicId: "Coding_Assistants_Introduction_Video-compressed_gjtaiu",
      url: "https://res.cloudinary.com/dxfzm62bv/video/upload/v1796196451/Coding_Assistants_Introduction_Video-compressed_gjtaiu.mp4",
    },
    "t04-v02": {
      publicId: "Coding_Assistants_Core_concepts_Video-compressed_wmwpow",
      url: "https://res.cloudinary.com/dxfzm62bv/video/upload/v1796196433/Coding_Assistants_Core_concepts_Video-compressed_wmwpow.mp4",
    },
    "t04-v03": {
      publicId: "Coding_Assistants_Hands-on_practice_Video-compressed_dc5msg",
      url: "https://res.cloudinary.com/dxfzm62bv/video/upload/v1796196435/Coding_Assistants_Hands-on_practice_Video-compressed_dc5msg.mp4",
    },
    "t04-v04": {
      publicId: "Coding_Assistants_Project_recap_Video-compressed_zlhkf5",
      url: "https://res.cloudinary.com/dxfzm62bv/video/upload/v1796196442/Coding_Assistants_Project_recap_Video-compressed_zlhkf5.mp4",
    },
    "t05-v01": {
      publicId: "Workflow_Automation_Introduction_video-compressed_hv5stp",
      url: "https://res.cloudinary.com/dxfzm62bv/video/upload/v1796196454/Workflow_Automation_Introduction_video-compressed_hv5stp.mp4",
    },
    "t05-v02": {
      publicId: "Workflow_Automation_Core_concepts_Video-compressed_owm4w1",
      url: "https://res.cloudinary.com/dxfzm62bv/video/upload/v1796196456/Workflow_Automation_Core_concepts_Video-compressed_owm4w1.mp4",
    },
    "t05-v03": {
      publicId: "Workflow_Automation_Hands-on_practice_Video-compressed_kmfk5g",
      url: "https://res.cloudinary.com/dxfzm62bv/video/upload/v1796196452/Workflow_Automation_Hands-on_practice_Video-compressed_kmfk5g.mp4",
    },
    "t05-v04": {
      publicId: "Workflow_Automation_Project_recap_Video-compressed_zewd0c",
      url: "https://res.cloudinary.com/dxfzm62bv/video/upload/v1796196464/Workflow_Automation_Project_recap_Video-compressed_zewd0c.mp4",
    },
  },
};

export function catalogCourseId(slug) {
  return `course-${String(slug || "").trim()}`;
}

function pad2(n) {
  return String(n).padStart(2, "0");
}

function topicTitlesForCourse(course) {
  const raw = Array.isArray(course?.modules) ? course.modules : [];
  const titles = raw
    .map((m) => (typeof m === "string" ? m : m?.title))
    .filter(Boolean);
  const filled = [...titles];
  while (filled.length < 5) {
    filled.push(`Topic ${filled.length + 1}`);
  }
  return filled.slice(0, 5);
}

function buildCurriculum({ slug, title, modules, image, category, categoryId, instructor }, cloudName = "") {
  const topics = topicTitlesForCourse({ modules }).map((topicTitle, ti) => {
    const topicKey = `t${pad2(ti + 1)}`;
    const videos = LESSON_LABELS.map((label, vi) => {
      const videoKey = `${topicKey}-v${pad2(vi + 1)}`;
      const publicId = `kyk/courses/${slug}/${topicKey}/v${pad2(vi + 1)}`;
      const override = COURSE_VIDEO_OVERRIDES[slug]?.[videoKey] || {};
      const resolvedPublicId = override.publicId || publicId;
      const deliveryCloud =
        cloudName ||
        (override.url && String(override.url).includes("res.cloudinary.com/")
          ? String(override.url).split("res.cloudinary.com/")[1]?.split("/")[0]
          : "") ||
        "dxfzm62bv";
      const rawUrl =
        override.url || cloudinaryVideoUrl(resolvedPublicId, deliveryCloud);
      const url = optimizeCloudinaryVideoUrl(rawUrl) || rawUrl;
      const ready = Boolean(url);
      return {
        id: `${catalogCourseId(slug)}-${videoKey}`,
        key: videoKey,
        title: `${topicTitle} — ${label}`,
        durationMins: LESSON_MINS[vi],
        publicId: resolvedPublicId,
        url,
        ready,
        guidePdfUrl: guidePdfForLesson(slug, videoKey),
        quizPdfUrl: quizPdfForLesson(slug, videoKey),
        isFreePreview: ti === 0 && vi === 0,
        order: ti * 4 + vi + 1,
      };
    });
    return {
      id: topicKey,
      title: topicTitle,
      videos,
    };
  });

  return {
    slug,
    courseId: catalogCourseId(slug),
    title,
    category,
    categoryId,
    instructor,
    image,
    topicCount: 5,
    videoCount: 20,
    topics,
  };
}

export function getAllCourseCurricula(cloudName = "") {
  return COURSE_BLOGS.filter((p) => !isCareerGuide(p)).map((post) =>
    buildCurriculum(post, cloudName)
  );
}

export function getCourseCurriculum(slug, cloudName = "") {
  const post = COURSE_BLOGS.find((p) => p.slug === slug && !isCareerGuide(p));
  if (!post) return null;
  return buildCurriculum(post, cloudName);
}

export function flattenCurriculumLessons(curriculum) {
  if (!curriculum?.topics) return [];
  const slug = curriculum.slug || "";
  return curriculum.topics.flatMap((topic, topicIndex) =>
    topic.videos.map((v) => ({
      ...v,
      moduleKey: topic.id,
      module_title: topic.title,
      moduleOrder: topicIndex + 1,
      guidePdfUrl: guidePdfForLesson(slug, v.key) || v.guidePdfUrl || "",
      quizPdfUrl: quizPdfForLesson(slug, v.key) || v.quizPdfUrl || "",
      videoUrl: v.ready ? v.url : "",
      video_url: v.ready ? v.url : "",
      duration: `${v.durationMins} min`,
      duration_mins: v.durationMins,
      completed: false,
      description: `Part of ${topic.title} in ${curriculum.title}.`,
    }))
  );
}

/** Five module slots for capstone projects (one after each topic’s 4 videos). */
export function curriculumModules(curriculum) {
  if (!curriculum?.topics) return [];
  return curriculum.topics.map((topic, i) => ({
    moduleKey: topic.id,
    moduleTitle: topic.title,
    moduleOrder: i + 1,
    lessonKeys: topic.videos.map((v) => v.key),
  }));
}

export function catalogCourseProduct(postOrSlug) {
  const post =
    typeof postOrSlug === "string"
      ? COURSE_BLOGS.find((p) => p.slug === postOrSlug)
      : postOrSlug;
  if (!post || isCareerGuide(post)) return null;
  return {
    type: "course",
    id: catalogCourseId(post.slug),
    title: post.title,
    price: courseUnitPrice(post),
    thumbnail: post.image || "",
    slug: post.slug,
  };
}

export const CATALOG_COURSE_PRODUCTS = COURSE_BLOGS.filter((p) => !isCareerGuide(p))
  .map((p) => catalogCourseProduct(p))
  .filter(Boolean);

export function slugFromCourseId(courseId) {
  const id = String(courseId || "");
  if (id.startsWith("course-")) return id.slice("course-".length);
  return slugifyTitle(id);
}
