from reportlab.lib.pagesizes import letter
from reportlab.lib.units import inch
from reportlab.lib import colors
from reportlab.lib.styles import ParagraphStyle
from reportlab.platypus import (
    SimpleDocTemplate, Paragraph, Spacer, HRFlowable, ListFlowable, ListItem
)
from reportlab.lib.enums import TA_LEFT
import os

INK = colors.HexColor("#17202A")
MUTED = colors.HexColor("#4A5560")
ACCENT = colors.HexColor("#008DB5")
LINE = colors.HexColor("#D8DEE4")

# Writes straight into public/ (relative to this script, which lives in cv-source/)
# so the portfolio's "Download CV" button always serves the latest version.
SCRIPT_DIR = os.path.dirname(os.path.abspath(__file__))
OUT_PATH = os.path.join(SCRIPT_DIR, "..", "public", "Mahmud_Un_Nabi_CV.pdf")

doc = SimpleDocTemplate(
    OUT_PATH,
    pagesize=letter,
    topMargin=0.5 * inch,
    bottomMargin=0.5 * inch,
    leftMargin=0.62 * inch,
    rightMargin=0.62 * inch,
    title="Mahmud Un Nabi - CV",
    author="Mahmud Un Nabi",
)

name_style = ParagraphStyle(
    "Name", fontName="Helvetica-Bold", fontSize=21, textColor=INK,
    spaceAfter=2, leading=25,
)
role_style = ParagraphStyle(
    "Role", fontName="Helvetica", fontSize=10.5, textColor=ACCENT,
    spaceAfter=6,
)
contact_style = ParagraphStyle(
    "Contact", fontName="Helvetica", fontSize=9.3, textColor=MUTED,
    spaceAfter=10, leading=13.5,
)
section_style = ParagraphStyle(
    "Section", fontName="Helvetica-Bold", fontSize=11.5, textColor=INK,
    spaceBefore=12, spaceAfter=5, leading=13,
)
body_style = ParagraphStyle(
    "Body", fontName="Helvetica", fontSize=9.7, textColor=INK,
    leading=14, alignment=TA_LEFT, spaceAfter=4,
)
subhead_style = ParagraphStyle(
    "Subhead", fontName="Helvetica-Bold", fontSize=10.2, textColor=INK,
    leading=13.5, spaceAfter=1,
)
meta_style = ParagraphStyle(
    "Meta", fontName="Helvetica-Oblique", fontSize=9.2, textColor=MUTED,
    leading=12.5, spaceAfter=3,
)
bullet_style = ParagraphStyle(
    "Bullet", fontName="Helvetica", fontSize=9.3, textColor=INK, leading=13,
)

def hr():
    return HRFlowable(width="100%", thickness=0.8, color=LINE, spaceBefore=2, spaceAfter=8)

def bullets(items):
    return ListFlowable(
        [ListItem(Paragraph(i, bullet_style), spaceAfter=2, bulletColor=INK) for i in items],
        bulletType="bullet", start="\u2022", leftIndent=14,
    )

story = []

# Header
story.append(Paragraph("Mahmud Un Nabi", name_style))
story.append(Paragraph(
    "Software Engineering Student &bull; Full Stack Developer &bull; "
    "Machine Learning &amp; Deep Learning Enthusiast &bull; Competitive Programmer",
    role_style
))
story.append(Paragraph(
    "Bangladesh &nbsp;|&nbsp; unmahmud@gmail.com &nbsp;|&nbsp; "
    "github.com/Mahmud394 &nbsp;|&nbsp; linkedin.com/in/mahmud-un-nabi-056808285 &nbsp;|&nbsp; "
    "codeforces.com/profile/Mahmud_Un_Nabi &nbsp;|&nbsp; leetcode.com/u/Mahmud_Un_Nabi",
    contact_style
))
story.append(hr())

# Summary
story.append(Paragraph("SUMMARY", section_style))
story.append(Paragraph(
    "Software Engineering undergraduate majoring in Data Science at Daffodil International "
    "University, working across three areas: full stack software development, machine learning "
    "and deep learning experimentation, and academic research. Currently working on two "
    "undergraduate theses: one auditing whether very high reported ML accuracy scores survive "
    "stricter, more realistic data-splitting strategies, and another on DevOps adoption "
    "intention among Software Engineering students.",
    body_style
))

# Education
story.append(Paragraph("EDUCATION", section_style))

story.append(Paragraph("Daffodil International University", subhead_style))
story.append(Paragraph(
    "Software Engineering &mdash; Major in Data Science &bull; Fall 2023 &ndash; Present &bull; "
    "Bangladesh &bull; <b>CGPA 3.60 / 4.00</b>",
    meta_style
))

story.append(Paragraph("Ispahani Cantonment Public School and College", subhead_style))
story.append(Paragraph(
    "Higher Secondary Certificate (HSC) &bull; 2022 &bull; <b>GPA 4.87 / 5.00</b>",
    meta_style
))

story.append(Paragraph("Al-Amin Academy School &amp; College", subhead_style))
story.append(Paragraph(
    "Secondary School Certificate (SSC) &bull; 2020 &bull; <b>GPA 5.00 / 5.00</b>",
    meta_style
))

# Thesis / Research
story.append(Paragraph("RESEARCH / UNDERGRADUATE THESES (ONGOING)", section_style))
story.append(Paragraph(
    "MCPC &mdash; Leakage Audit: Do 99% Accuracies Survive Stricter Splits?",
    subhead_style
))
story.append(Paragraph(
    "Machine Learning Research / Dataset Leakage / Model Evaluation",
    meta_style
))
story.append(Paragraph(
    "Investigating whether extremely high reported ML accuracy scores remain reliable under "
    "stricter, more realistic data-splitting strategies, auditing for potential data leakage "
    "and evaluating whether random train-test splitting produces overly optimistic performance "
    "estimates.",
    body_style
))
story.append(bullets([
    "Comparing random, group-based, subject-based, and (where supported) time-based data splits.",
    "Auditing datasets for duplicates and train-test contamination.",
    "Evaluating with accuracy, precision, recall, F1-score, and confusion matrices.",
]))

story.append(Paragraph(
    "Factors Influencing DevOps Adoption Intention among Undergraduate Software Engineering "
    "Students in Bangladesh: An Explainable Machine Learning Approach",
    subhead_style
))
story.append(Paragraph(
    "Software Engineering Education / Technology Adoption / Explainable Machine Learning",
    meta_style
))
story.append(Paragraph(
    "Investigating the factors that influence DevOps adoption intention among undergraduate "
    "Software Engineering students in Bangladesh, using primary survey data collection and an "
    "explainable machine learning approach so the predictions stay interpretable.",
    body_style
))
story.append(bullets([
    "Studying DevOps adoption intention among Software Engineering students through primary survey data collection.",
    "Exploring technology acceptance factors within a Software Engineering education context.",
    "Applying machine learning-based prediction combined with Explainable AI (XAI) techniques.",
]))

# Technical Skills
story.append(Paragraph("TECHNICAL SKILLS", section_style))
skills_table = [
    ("Programming Languages", "C, C++, Java, Python, JavaScript, PHP, SQL"),
    ("Frontend Development", "HTML5, CSS3, React.js, Tailwind CSS, Bootstrap"),
    ("Backend Development", "Node.js, Express.js, Django, PHP"),
    ("Database", "MySQL, PostgreSQL"),
    ("Tools & Technologies", "Git, GitHub, VS Code, XAMPP, REST APIs, Docker (exploring)"),
    ("Machine Learning", "Scikit-learn, Data Preprocessing, EDA, Feature Engineering, Model Evaluation, Cross-Validation, XGBoost, Random Forest"),
    ("Deep Learning", "Neural Networks, TensorFlow / Keras, RNN, LSTM, BiLSTM, GRU, Attention Mechanisms"),
    ("Data Science", "Pandas, NumPy, Matplotlib, Seaborn, Statistical Analysis, Data Visualization, Explainable AI (SHAP)"),
]
for label, value in skills_table:
    story.append(Paragraph(f"<b>{label}:</b> {value}", body_style))

# Projects — Software Development
story.append(Paragraph("PROJECTS \u2014 SOFTWARE DEVELOPMENT", section_style))

story.append(Paragraph("EstateHub &mdash; Smart Real Estate Marketplace", subhead_style))
story.append(Paragraph("React.js, Node.js, Express.js, MySQL &bull; github.com/Mahmud394/Estatehub", meta_style))
story.append(bullets([
    "AI-powered real estate marketplace connecting property buyers/renters with brokers, with Client, Broker, and Admin roles.",
    "Implemented property listing management, search and filtering, favorites, reviews, messaging, and notifications.",
    "Built EstateAI, a natural-language assistant that recommends matching properties based on user requirements.",
]))

story.append(Paragraph("Event Management System", subhead_style))
story.append(Paragraph("Python, Django, Tailwind CSS &bull; github.com/Mahmud394/Event-Management-System", meta_style))
story.append(Paragraph("Web-based application for managing events through a structured interface.", body_style))

story.append(Paragraph("Meducare", subhead_style))
story.append(Paragraph("PHP, MySQL &bull; github.com/Mahmud394/Meducare", meta_style))
story.append(Paragraph("Healthcare and medicine education project focused on organizing information with a structured database design.", body_style))

story.append(Paragraph("VolunteerHub", subhead_style))
story.append(Paragraph("github.com/Mahmud394/VolunteerHub-Dynamic-Volunteer-Engagement-Portal", meta_style))
story.append(bullets([
    "Volunteer management platform connecting volunteers and NGOs.",
    "Includes volunteer management, NGO management, admin management, and a structured project workflow.",
]))

story.append(Paragraph("Tic-Tac-Toe AI", subhead_style))
story.append(Paragraph("Artificial Intelligence, Algorithms &bull; github.com/Mahmud394/tic-tac-toe-game", meta_style))
story.append(Paragraph("Game-playing AI implementing the Minimax algorithm for intelligent decision-making.", body_style))

# Projects — Machine Learning / Deep Learning
story.append(Paragraph("PROJECTS \u2014 MACHINE LEARNING / DEEP LEARNING", section_style))

story.append(Paragraph("Student Stress Factors Analysis &amp; Prediction", subhead_style))
story.append(Paragraph(
    "Python, Pandas, NumPy, Matplotlib, Seaborn, Scikit-learn &bull; "
    "github.com/Mahmud394/ML-project-student-stress-prediction",
    meta_style
))
story.append(bullets([
    "Machine learning project analyzing and predicting student stress using the Student Stress Factors dataset.",
    "Covered EDA, numerical analysis, data visualization, preprocessing, feature selection and engineering.",
    "Trained and compared multiple machine learning models.",
]))

story.append(Paragraph("Investigating Overfitting and Regularization", subhead_style))
story.append(Paragraph(
    "Python, NumPy, Pandas, Matplotlib, TensorFlow / Keras &bull; "
    "github.com/Mahmud394/DL-project-Overfitting-and-Regularization",
    meta_style
))
story.append(bullets([
    "Trained a neural network on a small, noisy synthetic dataset to study how model complexity affects "
    "training vs. validation performance.",
    "Compared a baseline network, an L2-regularized network, and an early-stopped network.",
    "Research question: why doesn't minimizing training loss necessarily lead to better generalization?",
]))

story.append(Paragraph("Maternal Risk Prediction Using Machine Learning &amp; Deep Learning", subhead_style))
story.append(Paragraph("Python, Scikit-learn, XGBoost, TensorFlow / Keras, SHAP", meta_style))
story.append(bullets([
    "Experimental maternal health risk prediction study on Bangladesh-related health records "
    "(6,058 records, 8 clinical features, 3 risk classes, 80/20 split).",
    "Compared XGBoost, Random Forest, Simple RNN, LSTM, BiLSTM, GRU, and LSTM with Attention.",
    "Evaluated with accuracy, precision, recall, and F1-score; used SHAP for explainability.",
    "Note: RNN-based experiments used artificially constructed sequences, not genuine longitudinal "
    "patient monitoring data.",
]))

# Competitive programming
story.append(Paragraph("COMPETITIVE PROGRAMMING", section_style))
story.append(Paragraph(
    "Active on Codeforces (codeforces.com/profile/Mahmud_Un_Nabi) and LeetCode "
    "(leetcode.com/u/Mahmud_Un_Nabi), with ongoing practice in algorithms and data structures. "
    "Code and practice repositories are maintained on GitHub (github.com/Mahmud394).",
    body_style
))

doc.build(story)
print(f"written to {os.path.abspath(OUT_PATH)}")
