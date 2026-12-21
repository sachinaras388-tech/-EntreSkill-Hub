require('dotenv').config();
const crypto = require('crypto');
const mongoose = require('mongoose');
const connectDB = require('../config/db');
const User = require('../models/User');
const Skill = require('../models/Skill');
const BusinessIdea = require('../models/BusinessIdea');
const Roadmap = require('../models/Roadmap');
const Mentor = require('../models/Mentor');

const skillsData = [
    { name: 'Baking', category: 'Food', description: 'Prepare baked goods for local customers.', icon: 'B' },
    { name: 'Cooking', category: 'Food', description: 'Create food products and meal services.', icon: 'C' },
    { name: 'Tailoring', category: 'Craft', description: 'Make and alter clothing for customers.', icon: 'T' },
    { name: 'Sewing', category: 'Craft', description: 'Use sewing techniques to create useful products.', icon: 'S' },
    { name: 'Handicrafts', category: 'Craft', description: 'Design and make distinctive handmade items.', icon: 'H' },
    { name: 'Graphic Design', category: 'Digital', description: 'Create visual identities and digital content.', icon: 'G' },
    { name: 'Digital Marketing', category: 'Digital', description: 'Help businesses reach customers online.', icon: 'D' },
    { name: 'Photography', category: 'Creative', description: 'Create thoughtful images for people and brands.', icon: 'P' },
    { name: 'Repair Services', category: 'Technical', description: 'Diagnose and repair everyday technology.', icon: 'R' },
    { name: 'Gardening', category: 'Agriculture', description: 'Grow plants and support small garden projects.', icon: 'G' },
    { name: 'Web Development', category: 'Digital', description: 'Build and maintain websites and web tools.', icon: 'W' },
    { name: 'Teaching/Tutoring', category: 'Education', description: 'Help learners build practical skills.', icon: 'L' }
];

const resourceRoadmaps = [
    {
        title: 'Launch a Home Baking Studio',
        description: 'A practical path from choosing a signature menu to making your first repeat sales.',
        steps: [
            { order: 1, title: 'Choose a focused menu', description: 'Start with a small set of products you can make consistently and confidently.', category: 'Idea Validation', estimatedTime: '2-3 days', checklist: ['Choose 3-5 products', 'Ask potential customers what they would buy', 'Write down dietary and packaging needs'] },
            { order: 2, title: 'Work out your costs', description: 'Track ingredients, packaging, utilities, and the time each order takes.', category: 'Cost Estimation', estimatedTime: '2-4 days', checklist: ['Price ingredients per batch', 'Include packaging and delivery', 'Set a target margin'] },
            { order: 3, title: 'Prepare your workspace', description: 'Create a clean workflow and check the local food rules that apply to your business.', category: 'Operations', estimatedTime: '1 week', checklist: ['List essential equipment', 'Plan food-safe storage', 'Check local registration requirements'] },
            { order: 4, title: 'Find your first customers', description: 'Share a clear menu and take a small number of trial orders.', category: 'Marketing', estimatedTime: '1 week', checklist: ['Photograph your products', 'Create a simple order form', 'Ask early customers for feedback'] }
        ]
    },
    {
        title: 'Start a Tailoring and Alterations Service',
        description: 'Build a dependable local service around fit, finish, and clear customer communication.',
        steps: [
            { order: 1, title: 'Define your first services', description: 'Choose alterations and garment types you can deliver to a consistent standard.', category: 'Idea Validation', estimatedTime: '2-3 days', checklist: ['List your strongest services', 'Ask local customers what they need', 'Set realistic turnaround times'] },
            { order: 2, title: 'Set up tools and workspace', description: 'Organize the equipment and materials you need for the first month.', category: 'Skills & Tools', estimatedTime: '3-5 days', checklist: ['Check your sewing machine', 'Prepare measuring and cutting tools', 'Set up a clean fitting area'] },
            { order: 3, title: 'Create a simple price list', description: 'Estimate the time and materials for common jobs before you quote customers.', category: 'Cost Estimation', estimatedTime: '2 days', checklist: ['List common alterations', 'Estimate time per job', 'Write clear starting prices'] },
            { order: 4, title: 'Build local trust', description: 'Use clear booking details and careful delivery to earn referrals.', category: 'Marketing', estimatedTime: '1 week', checklist: ['Make a sample portfolio', 'Share your service area', 'Ask satisfied customers for referrals'] }
        ]
    },
    {
        title: 'Build a Social Content Design Studio',
        description: 'Offer clear, repeatable design packages to small businesses and independent makers.',
        steps: [
            { order: 1, title: 'Pick a customer group', description: 'Focus on a type of small business whose visual needs you understand.', category: 'Idea Validation', estimatedTime: '2-3 days', checklist: ['Choose one customer group', 'Review their current content', 'Talk to 5 possible customers'] },
            { order: 2, title: 'Create sample work', description: 'Prepare examples that show your style and the business problem each design solves.', category: 'Skills & Tools', estimatedTime: '1 week', checklist: ['Create 6 sample posts', 'Show two consistent visual styles', 'Organize a small online portfolio'] },
            { order: 3, title: 'Package your offer', description: 'Set simple deliverables, timelines, and revision limits for each package.', category: 'Cost Estimation', estimatedTime: '2-3 days', checklist: ['Define two package options', 'Estimate time and software costs', 'Write down revision terms'] },
            { order: 4, title: 'Find your first clients', description: 'Reach out with relevant examples and a specific offer to help.', category: 'Marketing', estimatedTime: '1 week', checklist: ['Build a list of 10 businesses', 'Personalize each message', 'Track replies and follow-ups'] }
        ]
    },
    {
        title: 'Offer Home Garden Starter Kits',
        description: 'Help nearby households begin growing herbs and easy-care plants with simple starter bundles.',
        steps: [
            { order: 1, title: 'Test the starter bundle', description: 'Choose a few plants that suit local conditions and beginners.', category: 'Idea Validation', estimatedTime: '3 days', checklist: ['Choose 3 easy-care plants', 'Ask local growers about seasonality', 'Get feedback on a sample kit'] },
            { order: 2, title: 'Find reliable supplies', description: 'Compare seed, soil, container, and packaging suppliers.', category: 'Skills & Tools', estimatedTime: '1 week', checklist: ['Compare 3 suppliers', 'Check product quality', 'Estimate storage needs'] },
            { order: 3, title: 'Calculate kit pricing', description: 'Include materials, assembly time, and delivery in your cost estimate.', category: 'Cost Estimation', estimatedTime: '2 days', checklist: ['Cost each kit component', 'Include assembly time', 'Test one price with customers'] },
            { order: 4, title: 'Show how to get started', description: 'Give buyers a clear care guide and a simple way to ask questions.', category: 'Marketing', estimatedTime: '1 week', checklist: ['Write a one-page care guide', 'Photograph the finished kit', 'Share a demonstration with local groups'] }
        ]
    },
    {
        title: 'Start a Mobile Repair Desk',
        description: 'Provide careful, convenient device checks and common repairs with transparent estimates.',
        steps: [
            { order: 1, title: 'Choose your repair scope', description: 'Start with device types and repairs you are qualified to perform.', category: 'Idea Validation', estimatedTime: '2-3 days', checklist: ['List supported devices', 'Choose repairs within your training', 'Ask local customers about demand'] },
            { order: 2, title: 'Prepare tools and process', description: 'Set up safe handling, diagnostics, and customer approval before work begins.', category: 'Operations', estimatedTime: '1 week', checklist: ['Prepare a basic tool list', 'Create a device intake checklist', 'Write a clear estimate approval step'] },
            { order: 3, title: 'Estimate time and parts', description: 'Track common parts and the time needed for each service.', category: 'Cost Estimation', estimatedTime: '3 days', checklist: ['List common replacement parts', 'Estimate labor time', 'Set a parts warranty policy'] },
            { order: 4, title: 'Build a trusted local service', description: 'Make booking, updates, and handover clear for every customer.', category: 'Marketing', estimatedTime: '1 week', checklist: ['Create a service list', 'Share your service area', 'Ask customers for a review'] }
        ]
    },
    {
        title: 'Create a Handmade Gifts Shop',
        description: 'Sell a small collection of thoughtful handmade products with clear photos and delivery details.',
        steps: [
            { order: 1, title: 'Choose a product collection', description: 'Build a cohesive set of products you can make repeatedly.', category: 'Idea Validation', estimatedTime: '1 week', checklist: ['Choose 3 starter products', 'Test materials and finish', 'Ask buyers which options they prefer'] },
            { order: 2, title: 'Plan production', description: 'Estimate how many items you can make and store each week.', category: 'Operations', estimatedTime: '3 days', checklist: ['Record time per item', 'List materials and suppliers', 'Set a weekly production target'] },
            { order: 3, title: 'Price and package each item', description: 'Include materials, labor, packaging, and platform fees in your pricing.', category: 'Cost Estimation', estimatedTime: '2-3 days', checklist: ['Calculate full item cost', 'Test package durability', 'Write care and delivery details'] },
            { order: 4, title: 'Open your first sales channel', description: 'Start with one clear channel and a small, well-presented collection.', category: 'Marketing', estimatedTime: '1 week', checklist: ['Photograph each product', 'Write concise descriptions', 'Choose one sales channel'] }
        ]
    },
    {
        title: 'Offer Friendly Family Photography',
        description: 'Create relaxed photo sessions for families, celebrations, and local community events.',
        steps: [
            { order: 1, title: 'Choose a session style', description: 'Define the type of sessions and customers you want to serve first.', category: 'Idea Validation', estimatedTime: '3 days', checklist: ['Choose two session types', 'Review local demand', 'Plan a sample session'] },
            { order: 2, title: 'Prepare your portfolio', description: 'Show consistent, well-edited examples that match your intended service.', category: 'Skills & Tools', estimatedTime: '1 week', checklist: ['Select 10 strong images', 'Create a simple portfolio page', 'Get permission before sharing client images'] },
            { order: 3, title: 'Set session packages', description: 'Make time, image counts, delivery, and price easy to understand.', category: 'Cost Estimation', estimatedTime: '2 days', checklist: ['Define two session lengths', 'Estimate editing time', 'Write delivery and cancellation terms'] },
            { order: 4, title: 'Book your first sessions', description: 'Share your work and make booking details clear.', category: 'Marketing', estimatedTime: '1 week', checklist: ['Share a sample gallery', 'Create a booking checklist', 'Ask clients for feedback'] }
        ]
    },
    {
        title: 'Run Beginner Digital Skills Workshops',
        description: 'Teach practical digital skills in small, supportive sessions for local learners.',
        steps: [
            { order: 1, title: 'Choose one workshop topic', description: 'Start with a practical skill learners can use immediately.', category: 'Idea Validation', estimatedTime: '2-3 days', checklist: ['Choose one beginner topic', 'Talk to possible learners', 'Set a useful learning outcome'] },
            { order: 2, title: 'Plan the session', description: 'Prepare a short lesson with time for guided practice and questions.', category: 'Skills & Tools', estimatedTime: '1 week', checklist: ['Outline 3 learning activities', 'Prepare practice materials', 'Choose a small group size'] },
            { order: 3, title: 'Set a fair workshop price', description: 'Estimate preparation time, venue, materials, and group size.', category: 'Cost Estimation', estimatedTime: '2 days', checklist: ['List session costs', 'Estimate preparation time', 'Compare local workshop rates'] },
            { order: 4, title: 'Invite your first learners', description: 'Share the topic, level, timing, and what participants will take home.', category: 'Marketing', estimatedTime: '1 week', checklist: ['Write a clear invitation', 'Share with local groups', 'Collect feedback after the session'] }
        ]
    }
];

const mentorData = [
    {
        name: 'Asha Kapoor', email: 'asha.kapoor@mentors.example', location: 'Jaipur',
        bio: 'A sample mentor profile focused on handmade products, small-batch production, and helping makers turn a first sale into a steady routine.',
        expertise: ['Handmade products', 'Small business planning', 'Pricing'], experienceYears: 12,
        certifications: ['Small Business Mentoring Certificate'], languages: ['English', 'Hindi'], rating: 4.9, totalSessions: 84
    },
    {
        name: 'Rohan Nair', email: 'rohan.nair@mentors.example', location: 'Kochi',
        bio: 'A sample mentor profile focused on digital services, portfolio building, and practical ways to find the first few clients.',
        expertise: ['Digital services', 'Portfolio building', 'Client outreach'], experienceYears: 9,
        certifications: ['Digital Marketing Professional'], languages: ['English', 'Malayalam'], rating: 4.8, totalSessions: 67
    },
    {
        name: 'Sana Qureshi', email: 'sana.qureshi@mentors.example', location: 'Mumbai',
        bio: 'A sample mentor profile focused on food businesses, customer discovery, and creating simple systems for repeat orders.',
        expertise: ['Food businesses', 'Customer research', 'Operations'], experienceYears: 11,
        certifications: ['Food Entrepreneurship Programme'], languages: ['English', 'Hindi', 'Urdu'], rating: 4.9, totalSessions: 102
    },
    {
        name: 'Vikram Shah', email: 'vikram.shah@mentors.example', location: 'Pune',
        bio: 'A sample mentor profile focused on repair services, responsible estimates, and building trust with local customers.',
        expertise: ['Repair services', 'Service design', 'Local marketing'], experienceYears: 10,
        certifications: ['Enterprise Development Programme'], languages: ['English', 'Hindi', 'Marathi'], rating: 4.7, totalSessions: 58
    }
];

async function getOrCreateSkill(skill) {
    return Skill.findOneAndUpdate(
        { name: skill.name },
        { $setOnInsert: skill },
        { new: true, upsert: true, setDefaultsOnInsert: true }
    );
}

async function getOrCreateMentor(data) {
    let user = await User.findOne({ email: data.email });
    if (!user) {
        user = await User.create({
            name: data.name,
            email: data.email,
            password: crypto.randomBytes(32).toString('hex'),
            role: 'mentor',
            location: data.location,
            bio: data.bio,
            profileCompleted: true
        });
    }
    if (user.role !== 'mentor') {
        throw new Error(`Demo mentor email is already used by a non-mentor account: ${data.email}`);
    }

    const existing = await Mentor.findOne({ user: user._id });
    if (existing) return existing;

    return Mentor.create({
        user: user._id,
        expertise: data.expertise,
        experienceYears: data.experienceYears,
        bio: data.bio,
        certifications: data.certifications,
        languages: data.languages,
        isVerified: true,
        rating: data.rating,
        totalSessions: data.totalSessions,
        hourlyRate: 0
    });
}

async function getOrCreateIdea(definition, skills) {
    let idea = await BusinessIdea.findOne({ title: definition.title });
    if (idea) return idea;

    const roadmapTitle = definition.roadmap.title;
    let roadmap = await Roadmap.findOne({ title: roadmapTitle });
    if (!roadmap) {
        roadmap = await Roadmap.create({
            title: definition.roadmap.title,
            description: definition.roadmap.description,
            steps: definition.roadmap.steps
        });
    }

    idea = await BusinessIdea.create({
        title: definition.title,
        description: definition.description,
        category: definition.category,
        requiredSkills: definition.skills.map((name) => skills[name]._id),
        interests: definition.interests,
        difficulty: definition.difficulty,
        estimatedStartupCost: definition.estimatedStartupCost,
        estimatedMonthlyIncome: definition.estimatedMonthlyIncome,
        timeToStart: definition.timeToStart,
        tags: definition.tags,
        roadmap: roadmap._id,
        isApproved: true
    });

    if (!roadmap.businessIdea) {
        roadmap.businessIdea = idea._id;
        await roadmap.save();
    }
    return idea;
}

async function seedDemoData() {
    await connectDB();

    const skills = {};
    for (const definition of skillsData) {
        skills[definition.name] = await getOrCreateSkill(definition);
    }

    const ideas = [
        {
            title: 'Home Baking Studio', category: 'Food', skills: ['Baking', 'Cooking'], interests: ['food', 'cooking', 'home-business'],
            description: 'Build a small home bakery around a focused menu of cakes, breads, or celebration treats. Start with a few products, test local demand, and grow through repeat orders.',
            difficulty: 'Beginner', estimatedStartupCost: 20000, estimatedMonthlyIncome: 28000, timeToStart: '2-4 weeks', tags: ['home-business', 'food', 'beginner'],
            roadmap: resourceRoadmaps[0]
        },
        {
            title: 'Tailoring and Alterations Service', category: 'Craft', skills: ['Tailoring', 'Sewing'], interests: ['fashion', 'crafts', 'local-business'],
            description: 'Offer dependable clothing alterations and custom pieces with clear turnaround times and a personal fitting experience.',
            difficulty: 'Beginner', estimatedStartupCost: 18000, estimatedMonthlyIncome: 35000, timeToStart: '2-3 weeks', tags: ['craft', 'local-business', 'service'],
            roadmap: resourceRoadmaps[1]
        },
        {
            title: 'Social Content Design Studio', category: 'Digital', skills: ['Graphic Design', 'Digital Marketing'], interests: ['design', 'freelancing', 'digital'],
            description: 'Create social media graphics and simple content packages for independent shops, makers, and neighborhood businesses.',
            difficulty: 'Beginner', estimatedStartupCost: 5000, estimatedMonthlyIncome: 40000, timeToStart: '1-2 weeks', tags: ['digital', 'freelance', 'remote'],
            roadmap: resourceRoadmaps[2]
        },
        {
            title: 'Home Garden Starter Kits', category: 'Agriculture', skills: ['Gardening', 'Photography'], interests: ['gardening', 'agriculture', 'home-business'],
            description: 'Prepare beginner-friendly herb and plant kits with simple care instructions for homes, balconies, and community groups.',
            difficulty: 'Beginner', estimatedStartupCost: 12000, estimatedMonthlyIncome: 22000, timeToStart: '2-4 weeks', tags: ['agriculture', 'local-business', 'products'],
            roadmap: resourceRoadmaps[3]
        },
        {
            title: 'Mobile Repair Desk', category: 'Technical', skills: ['Repair Services'], interests: ['technology', 'repair', 'local-business'],
            description: 'Provide convenient device checks and common repairs with careful handling, clear estimates, and honest service boundaries.',
            difficulty: 'Intermediate', estimatedStartupCost: 35000, estimatedMonthlyIncome: 45000, timeToStart: '3-6 weeks', tags: ['technical', 'repair', 'local-business'],
            roadmap: resourceRoadmaps[4]
        },
        {
            title: 'Handmade Gifts Shop', category: 'Craft', skills: ['Handicrafts', 'Photography'], interests: ['crafts', 'art', 'online-business'],
            description: 'Sell a curated collection of handmade gifts through a simple online storefront and local seasonal markets.',
            difficulty: 'Beginner', estimatedStartupCost: 10000, estimatedMonthlyIncome: 24000, timeToStart: '2-3 weeks', tags: ['crafts', 'online', 'products'],
            roadmap: resourceRoadmaps[5]
        },
        {
            title: 'Family Photography Sessions', category: 'Creative', skills: ['Photography', 'Digital Marketing'], interests: ['photography', 'creative', 'local-business'],
            description: 'Offer relaxed family and community photo sessions with simple packages and thoughtful image delivery.',
            difficulty: 'Intermediate', estimatedStartupCost: 30000, estimatedMonthlyIncome: 38000, timeToStart: '2-4 weeks', tags: ['creative', 'service', 'local-business'],
            roadmap: resourceRoadmaps[6]
        },
        {
            title: 'Beginner Digital Skills Workshops', category: 'Education', skills: ['Web Development', 'Teaching/Tutoring'], interests: ['education', 'technology', 'community'],
            description: 'Teach small groups practical digital skills through friendly, hands-on sessions and clear learning materials.',
            difficulty: 'Intermediate', estimatedStartupCost: 8000, estimatedMonthlyIncome: 30000, timeToStart: '2-3 weeks', tags: ['education', 'digital', 'community'],
            roadmap: resourceRoadmaps[7]
        }
    ];

    for (const idea of ideas) {
        await getOrCreateIdea(idea, skills);
    }
    for (const mentor of mentorData) {
        await getOrCreateMentor(mentor);
    }

    const [ideaCount, mentorCount, skillCount] = await Promise.all([
        BusinessIdea.countDocuments({ isApproved: true }),
        Mentor.countDocuments({ isVerified: true }),
        Skill.countDocuments({ isActive: true })
    ]);
    console.log(`Demo content is ready. Approved ideas: ${ideaCount}; verified mentors: ${mentorCount}; active skills: ${skillCount}.`);
    console.log('No database collections or existing records were deleted.');
}

seedDemoData()
    .catch((error) => {
        console.error('Demo data setup failed:', error.message);
        process.exitCode = 1;
    })
    .finally(async () => {
        await mongoose.disconnect();
    });
