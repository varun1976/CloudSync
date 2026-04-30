# ☁️ CloudSync
### *Professional Cloud-Based File Management System*

**CloudSync** is a high-performance, full-stack asset management platform designed to provide a seamless bridge between local environments and enterprise cloud storage. Built with a focus on **speed, security, and premium aesthetics**, it offers a modern "Glassmorphic" interface for managing assets at scale.

---

## 🚀 Key Features

### 💎 Premium User Experience
*   **Aesthetic UI**: A state-of-the-art interface featuring **Glassmorphism**, frosted blur effects, and dynamic glowing background animations.
*   **Adaptive Transitions**: Optimized layout dimensions with synchronized component heights for a smooth, scroll-free experience.
*   **Interactive Feedback**: Real-time toast notifications for every action—upload, download, refresh, and delete.

### 📁 Intelligent Asset Management
*   **High-Speed Uploads**: Professional drag-and-drop zone with real-time state synchronization.
*   **Smart Registry**: A live-updating file explorer with real-time **Search** functionality.
*   **Advanced Sorting**: Organize assets by **Name, Date, or File Size** with toggleable ASC/DESC orders.
*   **Secure Operations**: Secure file removal and on-demand S3 Pre-signed URL generation for protected downloads.

### 🛡️ Enterprise-Grade Backend
*   **AWS S3 Integration**: Scalable, high-durability storage using Amazon Simple Storage Service.
*   **Modular Architecture**: Cleanly separated logic for routes, controllers, and cloud configurations.
*   **Security Focused**: Comprehensive protection for environment variables and AWS credentials.

---

## 🛠️ Technical Stack

| Category | Technology |
| :--- | :--- |
| **Frontend** | React 19, Tailwind CSS (v4), React Icons (Lucide) |
| **Backend** | Node.js, Express |
| **Cloud Storage** | Amazon Web Services (AWS S3) |
| **State Management** | React Hooks, React Hot Toast |
| **Build Tools** | Vite, NPM |

---

## 📂 Project Structure

```text
CloudSync/
├── backend/
│   ├── config/            # S3 and environment configurations
│   ├── controllers/       # Business logic (upload, download, delete)
│   ├── Routes/            # API endpoint definitions
│   ├── index.js           # Server entry point
│   └── package.json
├── frontend/
│   ├── public/            # Static assets
│   ├── src/
│   │   ├── components/    # Modular UI components (Upload, Download)
│   │   ├── App.jsx        # Main application layout and tabs
│   │   ├── index.css      # Global styles and Glassmorphic tokens
│   │   └── main.jsx       # React entry point
│   ├── package.json
│   └── vite.config.js
├── .gitignore             # Security rules for Git
└── README.md              # Project documentation
```

---

## 🔧 Installation & Setup

1.  **Clone the Repository**:
    ```bash
    git clone https://github.com/varun1976/CloudSync.git
    ```
2.  **Configure Environment**:
    Create a `.env` file in the `/backend` directory:
    ```env
    PORT=5000
    AWS_REGION=your-region
    AWS_ACCESS_KEY=your-access-key
    AWS_SECRET_KEY=your-secret-key
    AWS_BUCKET_NAME=your-bucket-name
    ```
3.  **Install Dependencies**:
    ```bash
    # For Frontend
    cd frontend && npm install
    # For Backend
    cd backend && npm install
    ```
4.  **Launch the App**:
    ```bash
    # Start Backend
    npm start
    # Start Frontend
    npm run dev
    ```

---

## 📜 License
Distributed under the MIT License. See `LICENSE` for more information.

---

> [!IMPORTANT]
> **CloudSync** is designed for developers and teams who need a professional, white-labeled storage solution that looks as good as it performs.
