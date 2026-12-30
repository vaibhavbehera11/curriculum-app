export const OUTCOMES = ['PO1','PO2','PO3','PO4','PO5','PO6','PO7','PO8','PSO1','PSO2','PSO3']

export const sampleCourse = {
  "templateType": "theory",
  "academicYear": "2026-27",
  "title": "Data Mining Techniques",
  "code": "MM-MCA-14",
  "category": "Major Mandatory",
  "semester": "I",
  "prerequisite": "Basic knowledge of programming, Database Management Systems (DBMS), SQL, and data structures.",
  "knowledge": "Understand data preprocessing, pattern discovery, classification, clustering, association rule mining, and model evaluation techniques.",
  "skills": "Apply data mining algorithms and tools to analyse real-world datasets, build predictive models, and interpret results for informed decision-making.",
  "attitude": "Develop analytical thinking, ethical use of data, and a commitment to responsible, secure, and evidence-based decision-making.",
  "cos": [
    {
      "text": "Explain the fundamental concepts of data mining, data warehousing, OLAP, knowledge discovery, and data preprocessing techniques.",
      "bloom": "Understand",
      "map": [
        "3",
        "2",
        "-",
        "-",
        "-",
        "-",
        "-",
        "1",
        "1",
        "2",
        "1"
      ]
    },
    {
      "text": "Apply association rule mining techniques to discover frequent patterns and generate association rules from datasets.",
      "bloom": "Apply",
      "map": [
        "2",
        "3",
        "2",
        "-",
        "-",
        "-",
        "-",
        "1",
        "2",
        "3",
        "1"
      ]
    },
    {
      "text": "Apply classification and clustering algorithms to analyse data and develop predictive models.",
      "bloom": "Apply",
      "map": [
        "2",
        "3",
        "3",
        "-",
        "-",
        "-",
        "-",
        "2",
        "2",
        "3",
        "1"
      ]
    },
    {
      "text": "Apply web and text data using web mining and text mining techniques to extract useful information and support decision-making.",
      "bloom": "Apply",
      "map": [
        "2",
        "3",
        "2",
        "-",
        "3",
        "-",
        "-",
        "2",
        "2",
        "3",
        "2"
      ]
    }
  ],
  "scheme": {
    "theoryHours": "3",
    "tutorialHours": "-",
    "theoryCredits": "3",
    "tutorialCredits": "-",
    "ca": "25",
    "mse": "25",
    "endSem": "50",
    "termWork": "-"
  },
  "pedagogies": "Demonstration\nDiscussion-Based Learning\nCase study\nFlipped classroom\nCollaborative learning\nMOOCs videos-Relevant\nGroup based learning",
  "modules": [
    {
      "title": "Introduction to Data Mining, Data Warehousing, and OLAP",
      "co": "CO1",
      "hours": "8",
      "lectures": "9",
      "marks": "17",
      "u": "7",
      "ap": "8",
      "an": "-",
      "los": [
        {
          "text": "LO1: Explain the fundamentals of data mining and data warehousing.",
          "topics": "1.1 Introduction to Data Mining: Motivation and Importance\n1.2 Database Systems for Data Mining: Relational Databases, Parallel databases,Distributed database,ORDBMS\n1.3 Introduction to Data Warehousing (DW)\n1.4 Data Warehouse Architecture"
        },
        {
          "text": "LO2: Describe data warehouse architecture, ETL, and dimensional models.",
          "topics": "1.6 ETL (Extract, Transform, Load) Process\n1.7 Top-Down and Bottom-Up Approaches to Data Warehousing\n1.8 Characteristics and Benefits of Data Warehouses and Data Marts\n1.9 Dimensional Modeling: Star Schema, Snowflake Schema, and Fact Constellation Schema"
        },
        {
          "text": "LO3: Differentiate between OLAP and OLTP and explain OLAP models.",
          "topics": "1.10 Introduction to OLAP in Data Warehousing\n1.11 Major Features and Functions of OLAP\n1.12 OLAP Models: ROLAP and MOLAP\n1.13 Comparison of OLAP and OLTP"
        }
      ]
    },
    {
      "title": "Data Mining and Preprocessing",
      "co": "CO1",
      "hours": "4",
      "lectures": "5",
      "marks": "8.",
      "u": "5",
      "ap": "5",
      "an": "-",
      "los": [
        {
          "text": "LO1: Explain the knowledge discovery process, data mining functionalities, and mining techniques.",
          "topics": "2.1 Knowledge Discovery in Databases (KDD): Motivation and Importance\n2.2 Knowledge Discovery (KDD) Process\n2.3 Data Mining Functionalities\n2.4 Interesting Patterns in Data Mining\n2.5 Data Mining Techniques: Supervised and Unsupervised Learning\n2.6 Major Issues in Data Mining"
        },
        {
          "text": "LO2: Apply appropriate data preprocessing techniques to prepare data for mining.",
          "topics": "2.7 Importance of Data Preprocessing\n2.8 Missing Data Handling and Data Cleaning\n2.9 Data Integration and Data Transformation\n2.10 Data Reduction and Discretization\n2.11 Outlier Detection"
        },
        {
          "text": "LO3: Analyse real-world applications and challenges of data mining across different domains.",
          "topics": "2.12\nApplications of Data Mining"
        }
      ]
    },
    {
      "title": "Association Rule Mining and Applications",
      "co": "CO2",
      "hours": "6",
      "lectures": "7",
      "marks": "13",
      "u": "-",
      "ap": "7",
      "an": "7",
      "los": [
        {
          "text": "LO1: Explain the concepts, measures, and applications of association rule mining and frequent itemset mining.",
          "topics": "3.1 Introduction to Association Rule Mining\n3.2 Concepts of Association Rules\n3.3 Applications of Association Rule Mining\n3.4 Measures of Association Rules: Support and Confidence\n3.5 Frequent Itemsets and Market Basket Analysis"
        },
        {
          "text": "LO2: Apply the Apriori algorithm and associative classification techniques to discover patterns and build classifiers.",
          "topics": "3.6 Apriori Algorithm: Overview and Algorithm Steps\n3.7 Associative Classification\n3.8 Rule Mining for Classification and Classifier Construction"
        }
      ]
    },
    {
      "title": "Data Mining Algorithm-Classification",
      "co": "CO3",
      "hours": "8",
      "lectures": "9",
      "marks": "17",
      "u": "-",
      "ap": "8",
      "an": "8",
      "los": [
        {
          "text": "LO1: Explain the principles and working of statistical and probabilistic classification algorithms.",
          "topics": "4.1 Introduction to Classification\n4.2 Statistical-Based Classification: Regression\n4.3 Naïve Bayesian Classification"
        },
        {
          "text": "LO2: Apply distance-based and decision tree classification algorithms to classify data and evaluate predictive models.",
          "topics": "4.4 Distance-Based Classification: K-Nearest Neighbor (KNN)\n4.5 Decision Tree Classification\n4.6 ID3 Decision Tree Algorithm\n4.7 C4.5 Decision Tree Algorithm\n4.8 CART (Classification and Regression Trees)"
        }
      ]
    },
    {
      "title": "Data Mining Algorithm-Clustering",
      "co": "CO3",
      "hours": "8",
      "lectures": "9",
      "marks": "17",
      "u": "-",
      "ap": "8",
      "an": "8",
      "los": [
        {
          "text": "LO1: Explain the concepts and types of clustering techniques.",
          "topics": "5.1 Introduction to Clustering\n5.2 Clustering Methods and Applications"
        },
        {
          "text": "LO2: Apply K-Means and hierarchical clustering algorithms for data grouping and analysis.",
          "topics": "5.3 Partitioning Methods: K-Means Clustering\n5.4 Hierarchical Clustering\n5.5 Agglomerative Clustering\n5.6 Divisive Clustering"
        }
      ]
    },
    {
      "title": "Web Mining and Text Mining",
      "co": "CO4",
      "hours": "6",
      "lectures": "6",
      "marks": "13",
      "u": "7",
      "ap": "-",
      "an": "7",
      "los": [
        {
          "text": "LO1: Explain the concepts, types, and applications of web mining. Apply web mining techniques and analytics tools to analyse web data.",
          "topics": "6.1 Introduction to Web Mining\n6.2 Features, Tasks, and Applications of Web Mining\n6.3 Types of Web Mining: Web Content Mining, Web Structure Mining, and Web Usage Mining"
        },
        {
          "text": "LO2: Explain text mining concepts, information retrieval methods, and techniques for handling textual data and emoticons.",
          "topics": "6.4 Introduction to Text Mining\n6.5 Text Data Analysis and Information Retrieval\n6.6 Text Retrieval Methods\n6.7 Importance of Emoticons in Text Mining\n6.8 Techniques for Handling Emoticons\n6.9 Case Study: Google Analytics"
        }
      ]
    }
  ],
  "selfLearning": [
    {
      "text": "Comparison of Real-Time Data Warehousing and Traditional Data Warehousing.",
      "hours": "1",
      "co": "CO1"
    },
    {
      "text": "Types of association rules in data mining",
      "hours": "1",
      "co": "CO2"
    },
    {
      "text": "Applications of Regression, Naïve Bayes, KNN, and CART in different domains. (Fast learner)",
      "hours": "1",
      "co": "CO3"
    },
    {
      "text": "Comparison of clustering results using K-Means and Hierarchical clustering on the same dataset.",
      "hours": "1",
      "co": "CO3"
    },
    {
      "text": "Case Study: Sentiment analysis of customer reviews using text mining.",
      "hours": "1",
      "co": "CO4"
    }
  ],
  "books": [
    {
      "title": "Data Mining: Concepts and Techniques",
      "authors": "Jiawei Han, Micheline Kamber, Jian Pei",
      "publisher": "Morgan Kaufmann, 3rd Edition, ISBN: 978-0123814791"
    },
    {
      "title": "Introduction to Data Mining",
      "authors": "Pang-Ning Tan, Michael Steinbach, Anuj Karpatne, Vipin Kumar",
      "publisher": "Pearson, 2nd Edition, ISBN: 978-0133128901"
    },
    {
      "title": "Data Warehousing in the Real World: A Practical Guide for Building Decision Support Systems",
      "authors": "Sam Anahory, Dennis Murray",
      "publisher": "Pearson/Addison-Wesley, 1st Edition, ISBN: 978-0201175196"
    },
    {
      "title": "Data Mining Techniques: For Marketing, Sales, and Customer Relationship Management",
      "authors": "Michael J. A. Berry, Gordon S. Linoff",
      "publisher": "Wiley, 3rd Edition, ISBN: 978-1118879368"
    },
    {
      "title": "Web Data Mining: Exploring Hyperlinks, Contents, and Usage Data",
      "authors": "Bing Liu",
      "publisher": "Springer, 2nd Edition, ISBN: 978-3642194597"
    },
    {
      "title": "Text Mining: Classification, Clustering, and Applications",
      "authors": "Ashok Srivastava, Mehran Sahami",
      "publisher": "Chapman & Hall/CRC, 1st Edition, ISBN: 978-1584884354"
    }
  ],
  "online": [
    {
      "name": "NPTEL – Data Mining (Prof. Pabitra Mitra, IIT Kharagpur)",
      "description": "Comprehensive video lectures covering data preprocessing, association rule mining, classification, clustering, and real-world case studies."
    },
    {
      "name": "NPTEL – Data Mining for Decision Making (IIT Mandi)",
      "description": "Covers data mining techniques, predictive analytics, decision trees, clustering, and business decision-making with practical examples."
    },
    {
      "name": "NPTEL – Database Management System: Data Warehousing and OLAP Lecture",
      "description": "Introduces data warehousing concepts, ETL, OLAP architecture, and multidimensional data analysis."
    },
    {
      "name": "Great Learning – Data Mining Full Course (YouTube)",
      "description": "Beginner-friendly video course covering data mining concepts, preprocessing, machine learning, clustering, and outlier detection."
    },
    {
      "name": "NPTEL – Data Mining Playlist (IIT Kharagpur)",
      "description": "Complete playlist of 40+ lectures aligned with a university-level Data Mining syllabus."
    },
    {
      "name": "NPTEL – Data Mining and Knowledge Discovery Lecture",
      "description": "Focuses on Knowledge Discovery (KDD), data mining process, and industrial applications."
    }
  ]
}
