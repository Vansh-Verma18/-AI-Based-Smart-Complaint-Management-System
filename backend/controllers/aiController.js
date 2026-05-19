const axios = require('axios');
const Complaint = require('../models/Complaint');

// AI Analysis using OpenAI API (you can also use Google Gemini)
const analyzeWithAI = async (title, description, category) => {
  try {
    // Using OpenAI API
    const response = await axios.post(
      'https://api.openai.com/v1/chat/completions',
      {
        model: 'gpt-3.5-turbo',
        messages: [
          {
            role: 'system',
            content: 'You are a complaint analysis assistant. Analyze complaints and provide priority level, department recommendation, summary, and auto-response.'
          },
          {
            role: 'user',
            content: `Analyze this complaint:
Title: ${title}
Description: ${description}
Category: ${category}

Provide:
1. Priority (Low/Medium/High/Critical)
2. Recommended Department
3. Brief Summary (max 50 words)
4. Auto-generated Response to user (professional and reassuring)`
          }
        ],
        temperature: 0.7,
        max_tokens: 500
      },
      {
        headers: {
          'Authorization': `Bearer ${process.env.AI_API_KEY}`,
          'Content-Type': 'application/json'
        }
      }
    );

    const aiResponse = response.data.choices[0].message.content;
    
    // Parse AI response (basic parsing - you can improve this)
    const lines = aiResponse.split('\n').filter(line => line.trim());
    
    return {
      priority: extractPriority(aiResponse),
      department: extractDepartment(aiResponse, category),
      summary: extractSummary(aiResponse),
      autoResponse: extractAutoResponse(aiResponse)
    };
  } catch (error) {
    console.error('AI API Error:', error.message);
    // Fallback to rule-based analysis
    return ruleBasedAnalysis(title, description, category);
  }
};

// Fallback rule-based analysis
const ruleBasedAnalysis = (title, description, category) => {
  const text = `${title} ${description}`.toLowerCase();
  
  // Priority detection
  let priority = 'Medium';
  const urgentKeywords = ['urgent', 'emergency', 'critical', 'danger', 'immediate', 'severe'];
  const highKeywords = ['broken', 'damaged', 'leaking', 'not working', 'problem'];
  
  if (urgentKeywords.some(keyword => text.includes(keyword))) {
    priority = 'Critical';
  } else if (highKeywords.some(keyword => text.includes(keyword))) {
    priority = 'High';
  }
  
  // Department recommendation
  const departmentMap = {
    'Water Supply': 'Water Department',
    'Electricity': 'Electricity Department',
    'Garbage': 'Sanitation Department',
    'Road': 'Public Works Department',
    'Street Light': 'Municipal Lighting Department',
    'Other': 'General Administration'
  };
  
  const department = departmentMap[category] || 'General Administration';
  
  // Summary
  const summary = description.length > 100 
    ? description.substring(0, 97) + '...' 
    : description;
  
  // Auto response
  const autoResponse = `Dear ${category} complaint registrant, 

Thank you for bringing this matter to our attention. Your complaint has been registered and assigned to the ${department}. 

Priority Level: ${priority}

Our team will review your complaint and take appropriate action. You will be notified of any updates via email.

We appreciate your patience and cooperation.

Best regards,
Complaint Management Team`;
  
  return { priority, department, summary, autoResponse };
};

// Helper functions to extract information from AI response
const extractPriority = (text) => {
  const priorityMatch = text.match(/Priority[:\s]*(Low|Medium|High|Critical)/i);
  return priorityMatch ? priorityMatch[1] : 'Medium';
};

const extractDepartment = (text, category) => {
  const deptMatch = text.match(/Department[:\s]*([^\n]+)/i);
  if (deptMatch) return deptMatch[1].trim();
  
  // Fallback
  const departmentMap = {
    'Water Supply': 'Water Department',
    'Electricity': 'Electricity Department',
    'Garbage': 'Sanitation Department',
    'Road': 'Public Works Department',
    'Street Light': 'Municipal Lighting Department'
  };
  return departmentMap[category] || 'General Administration';
};

const extractSummary = (text) => {
  const summaryMatch = text.match(/Summary[:\s]*([^\n]+)/i);
  return summaryMatch ? summaryMatch[1].trim() : text.substring(0, 100);
};

const extractAutoResponse = (text) => {
  const responseMatch = text.match(/Response[:\s]*([\s\S]+?)(?=\n\n|$)/i);
  return responseMatch ? responseMatch[1].trim() : 'Your complaint has been registered and will be addressed soon.';
};

// @desc    AI Complaint Analyzer
// @route   POST /api/ai/analyze
// @access  Public
exports.analyzeComplaint = async (req, res) => {
  try {
    const { complaintId, title, description, category } = req.body;

    if (!title || !description || !category) {
      return res.status(400).json({
        success: false,
        message: 'Please provide title, description, and category'
      });
    }

    // Get AI analysis
    const analysis = await analyzeWithAI(title, description, category);

    // If complaintId is provided, update the complaint
    if (complaintId) {
      const complaint = await Complaint.findByIdAndUpdate(
        complaintId,
        {
          priority: analysis.priority,
          department: analysis.department,
          aiSummary: analysis.summary,
          autoResponse: analysis.autoResponse
        },
        { new: true }
      );

      if (!complaint) {
        return res.status(404).json({
          success: false,
          message: 'Complaint not found'
        });
      }

      return res.status(200).json({
        success: true,
        message: 'AI analysis completed and complaint updated',
        data: {
          complaint,
          analysis
        }
      });
    }

    // Return analysis only
    res.status(200).json({
      success: true,
      message: 'AI analysis completed',
      data: analysis
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message
    });
  }
};
