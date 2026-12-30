export interface MinistryGroup {
  title: string;
  items: {
    name: string;
    description: string;
    reference: string;
    leadership?: boolean;
  }[];
}

export const ministries: MinistryGroup[] = [
  {
    "title": "Welcome",
    "items": [
      {
        "name": "Hospitality Ministry",
        "description": "Welcoming with Love • Serving with Joy",
        "reference": "Hebrews 13:2"
      },
      {
        "name": "Ushers Ministry",
        "description": "Serving with Order • Guiding with Care",
        "reference": "1 Corinthians 14:33"
      }
    ]
  },
  {
    "title": "Learning & Fellowship",
    "items": [
      {
        "name": "Sunday School",
        "description": "Teaching the Word • Growing Faith from the Ground Up",
        "reference": "Proverbs 22:6"
      },
      {
        "name": "Senior Circle",
        "description": "Honoring Wisdom • Sharing Fellowship",
        "reference": "Proverbs 20:29"
      },
      {
        "name": "Nehemiah Club",
        "description": "Building Faith • Strengthening Purpose",
        "reference": "Nehemiah 2:18"
      },
      {
        "name": "Men’s Ministry",
        "description": "Strengthening Men • Building Godly Leadership",
        "reference": "1 Corinthians 16:13"
      },
      {
        "name": "Women’s Ministry",
        "description": "Growing in Faith • Walking in Purpose",
        "reference": "Proverbs 31:25"
      }
    ]
  },
  {
    "title": "Service",
    "items": [
      {
        "name": "Missionaries",
        "description": "Sharing the Gospel • Serving Beyond Borders",
        "reference": "Matthew 28:19"
      },
      {
        "name": "Media Arts",
        "description": "Creative Expression • Digital Storytelling",
        "reference": "Habakkuk 2:2"
      },
      {
        "name": "Facilities Management",
        "description": "Caring for God’s House • Supporting Ministry Operations",
        "reference": "1 Corinthians 14:40"
      }
    ]
  },
  {
    "title": "Leadership",
    "items": [
      {
        "name": "Ministerial Staff",
        "description": "Leading with Integrity • Serving with Compassion",
        "reference": "Acts 20:28",
        "leadership": true
      },
      {
        "name": "Deacons Ministry",
        "description": "Servants of the Church • Leaders in Faith",
        "reference": "Acts 6:3"
      },
      {
        "name": "Trustees Ministry",
        "description": "Stewards of God’s House • Guardians of the Church",
        "reference": "1 Corinthians 4:2"
      }
    ]
  }
];
