const mongoose = require('mongoose');
require('dotenv').config();

const Criminal = require('./models/Criminal');
const Chargesheet = require('./models/Chargesheet');

const createDummyData = async () => {
  try {
    console.log('🔌 Connecting to MongoDB...');
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('✅ Connected to MongoDB');

    // Clear existing data
    await Criminal.deleteMany({});
    await Chargesheet.deleteMany({});
    console.log('🧹 Cleared existing criminal and chargesheet data');

    // Comprehensive Criminal Data
    const criminalsData = [
      {
        name: 'Ramesh Kumar Verma',
        alias: 'Ram Verma, Ramesh Don',
        dob: new Date('1985-03-15'),
        photoUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face',
        modusOperandi: 'Targets jewelry shops during evening hours using stolen motorcycles for escape. Operates with 2-3 accomplices, threatens shop owners with country-made pistols, specializes in gold ornament theft. Has connections with local fencing networks in Mumbai suburbs. Previous convictions include armed robbery (2023) and theft (2022). Known to change appearance frequently and uses multiple fake identity cards.',
        isActive: true
      },
      {
        name: 'Priya Devi Sharma',
        alias: 'Priya Don, Masterji',
        dob: new Date('1980-07-22'),
        photoUrl: 'https://images.unsplash.com/photo-1494790108755-2616b612b601?w=150&h=150&fit=crop&crop=face',
        modusOperandi: 'Creates fake documents and bank accounts for financial fraud. Former bank employee with insider knowledge of banking systems. Specializes in credit card fraud, identity theft, and forgery. Uses technology to create sophisticated fake documents including Aadhaar cards, PAN cards, and bank statements. Operates through multiple shell companies and maintains international connections for money laundering.',
        isActive: true
      },
      {
        name: 'Mohammed Salim Khan',
        alias: 'Salim Bhai, Metro Salim',
        dob: new Date('1975-12-08'),
        photoUrl: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face',
        modusOperandi: 'Uses auto rickshaw to transport drugs across Hyderabad. Operates in railway stations and bus terminals. Part of larger interstate drug trafficking network. Specializes in heroin and charas smuggling from Northeast states. Has established contacts with suppliers in Manipur and distributors in southern states. Uses legitimate auto rickshaw business as cover for illegal activities.',
        isActive: true
      },
      {
        name: 'Deepak Singh Rajput',
        alias: 'Deep, Rajput Saheb',
        dob: new Date('1988-01-30'),
        photoUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop&crop=face',
        modusOperandi: 'Uses legal loopholes and intimidation for illegal land acquisition. Real estate agent with political connections. Specializes in grabbing agricultural land from farmers using forged documents and muscle power. Operates through legitimate real estate business. Known to use violence and threats against original landowners. Has network of corrupt officials and legal experts.',
        isActive: true
      },
      {
        name: 'Anjali Kumari Yadav',
        alias: 'Anjali Madam, Lady Don',
        dob: new Date('1982-09-12'),
        photoUrl: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face',
        modusOperandi: 'Operates interstate human trafficking ring through legitimate business fronts. Targets young women from rural areas with false promises of employment. Maintains safe houses across multiple states. Uses fake recruitment agencies and placement consultancies as cover. Has international connections for trafficking across borders. Known for using sophisticated communication methods to avoid detection.',
        isActive: true
      },
      {
        name: 'Ravi Prakash Mishra',
        alias: 'Ravi Cyber, Tech Ravi',
        dob: new Date('1992-04-18'),
        photoUrl: 'https://images.unsplash.com/photo-1507591064344-4c6ce005b128?w=150&h=150&fit=crop&crop=face',
        modusOperandi: 'Creates fake websites and mobile apps for cybercrime. Software developer turned criminal specializing in online fraud, cryptocurrency scams, and identity theft. Creates sophisticated phishing websites that mimic legitimate banking and e-commerce sites. Uses social engineering to trick victims into revealing personal information. Operates multiple fake social media profiles and uses VPN networks to hide identity.',
        isActive: true
      },
      {
        name: 'Suresh Patil Gawande',
        alias: 'Patil Saheb, Suresh Gawande',
        dob: new Date('1978-11-25'),
        photoUrl: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=150&h=150&fit=crop&crop=face',
        modusOperandi: 'Alcohol smuggling and bootlegging operations across Maharashtra and Karnataka border. Uses agricultural trucks and tempo vehicles to transport illegal liquor. Has established network of corrupt excise officials and police personnel. Operates distilleries in remote villages. Known for bribing local officials and using political influence to avoid arrests. Specializes in manufacturing and distribution of spurious liquor.',
        isActive: true
      },
      {
        name: 'Kavita Devi Agarwal',
        alias: 'Kavita Madam, Gold Lady',
        dob: new Date('1983-06-14'),
        photoUrl: 'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=150&h=150&fit=crop&crop=face',
        modusOperandi: 'Gold smuggling and hawala operations between India and Middle East countries. Former jewelry shop owner turned smuggler. Uses legitimate jewelry business as front for illegal gold trading. Has contacts with international smuggling networks in Dubai and Singapore. Specializes in converting black money into gold and smuggling it across borders. Uses women couriers for transportation.',
        isActive: true
      }
    ];

    console.log('👨‍💼 Creating criminal records...');
    const createdCriminals = [];
    
    for (const criminalData of criminalsData) {
      const criminal = new Criminal(criminalData);
      const savedCriminal = await criminal.save();
      createdCriminals.push(savedCriminal);
      console.log(`✅ Created criminal: ${criminalData.name}`);
    }

    // Create Chargesheets
    const chargesheetsData = [
      {
        caseId: 'FIR001-2023',
        date: new Date('2023-11-15'),
        crimeType: 'Robbery',
        summary: 'Armed robbery at Suresh Jewellers in Andheri East. Accused threatened shop owner with country-made pistol and looted gold ornaments worth Rs. 5,50,000. CCTV footage shows accused entering shop at 7:30 PM with accomplices. Fingerprints recovered from weapon match database records.',
        criminalId: createdCriminals[0]._id,
        isActive: true
      },
      {
        caseId: 'FIR015-2023',
        date: new Date('2023-10-22'),
        crimeType: 'Fraud',
        summary: 'Financial fraud involving creation of fake bank accounts and fraudulent transactions totaling Rs. 25,00,000 across multiple banks in Delhi. Accused used forged documents including fake Aadhaar and PAN cards. Digital forensics revealed sophisticated money laundering operation.',
        criminalId: createdCriminals[1]._id,
        isActive: true
      },
      {
        caseId: 'FIR025-2023',
        date: new Date('2023-12-01'),
        crimeType: 'Drug Offense',
        summary: 'Drug trafficking case involving transportation of 2.5 kg heroin from Manipur to Hyderabad via train. Accused used auto rickshaw for local distribution. NCB investigation revealed interstate network with connections to Northeast suppliers and southern distributors.',
        criminalId: createdCriminals[2]._id,
        isActive: true
      },
      {
        caseId: 'FIR035-2023',
        date: new Date('2023-11-28'),
        crimeType: 'Fraud',
        summary: 'Illegal land grabbing in Mansarovar area involving agricultural land worth Rs. 1.2 crore. Accused used intimidation tactics and forged property documents to acquire land from farmers. Multiple complaints filed by original landowners regarding threats and violence.',
        criminalId: createdCriminals[3]._id,
        isActive: true
      },
      {
        caseId: 'FIR045-2023',
        date: new Date('2023-07-25'),
        crimeType: 'Kidnapping',
        summary: 'Human trafficking case involving interstate transportation of young women from rural Bihar to metropolitan cities. Accused operated through fake recruitment agencies promising employment opportunities. Safe houses discovered in multiple states with evidence of forced labor.',
        criminalId: createdCriminals[4]._id,
        isActive: true
      },
      {
        caseId: 'FIR055-2023',
        date: new Date('2023-10-08'),
        crimeType: 'Cybercrime',
        summary: 'Sophisticated cybercrime operation involving creation of fake banking websites and mobile applications. Accused used phishing techniques to steal login credentials of over 500 victims. Cryptocurrency wallet analysis revealed laundering of Rs. 15,00,000 through digital currencies.',
        criminalId: createdCriminals[5]._id,
        isActive: true
      },
      {
        caseId: 'FIR065-2023',
        date: new Date('2023-09-12'),
        crimeType: 'Other',
        summary: 'Alcohol smuggling and bootlegging operations across Maharashtra-Karnataka border. Accused operated illegal distilleries in remote villages and used agricultural vehicles for transportation. Excise department raid recovered 5000 liters of illegal liquor and manufacturing equipment.',
        criminalId: createdCriminals[6]._id,
        isActive: true
      },
      {
        caseId: 'FIR075-2023',
        date: new Date('2023-08-30'),
        crimeType: 'Other',
        summary: 'Gold smuggling operation between India and Middle East countries involving illegal transportation of gold bars worth Rs. 2.5 crore. Accused used women couriers and legitimate jewelry business as cover. Customs investigation revealed hawala connections and money laundering through multiple shell companies.',
        criminalId: createdCriminals[7]._id,
        isActive: true
      }
    ];

    console.log('📋 Creating chargesheets...');
    
    for (const chargesheetData of chargesheetsData) {
      const chargesheet = new Chargesheet(chargesheetData);
      await chargesheet.save();
      console.log(`✅ Created chargesheet: ${chargesheetData.caseId}`);
    }

    console.log('\n🎉 All dummy data created successfully!');
    console.log('\n📊 Data Summary:');
    console.log('=====================================');
    console.log(`👨‍💼 Criminals: ${criminalsData.length}`);
    console.log(`📋 Chargesheets: ${chargesheetsData.length}`);
    console.log('🔍 Crimes: Robbery, Fraud, Drug Trafficking, Land Grabbing, Cybercrime, Smuggling');
    console.log('🏛️ Courts: Mumbai, Delhi, Hyderabad, Jaipur');
    console.log('📸 All criminals have profile photos from Unsplash');
    console.log('=====================================');

    process.exit(0);
  } catch (error) {
    console.error('❌ Error creating dummy data:', error);
    process.exit(1);
  }
};

createDummyData();