# ☁️ CloudSync
### *Professional Cloud-Based File Management System*

**CloudSync** is a high-performance, full-stack asset management platform designed to provide a seamless bridge between local environments and enterprise cloud storage. Built with a focus on **speed, security, and premium aesthetics**, it offers a modern "Glassmorphic" interface for managing assets at scale.

---

## 🚀 Core Features

### 💎 Premium User Experience
*   **Aesthetic UI**: A state-of-the-art interface featuring **Glassmorphism**, frosted blur effects, and dynamic glowing background animations.
*   **Adaptive Transitions**: Optimized layout dimensions with synchronized component heights to ensure a smooth, scroll-free dashboard experience.
*   **Interactive Feedback**: Real-time toast notifications (via `react-hot-toast`) for every action—from upload progress to registry synchronization.

### 📁 Intelligent Asset Management
*   **High-Speed Uploads**: A professional drag-and-drop zone supporting high-speed synchronization with AWS S3.
*   **Smart Registry**: A live-updating file explorer with real-time **Search** functionality.
*   **Advanced Sorting**: Multi-criteria sorting logic allowing users to organize assets by **Name, Date, or File Size** with toggleable ASC/DESC orders.
*   **Secure Downloads**: On-demand generation of S3 Pre-signed URLs for secure, temporary access to cloud assets.

### 🛡️ Enterprise-Grade Backend
*   **AWS S3 Integration**: Leverages the power of Amazon Simple Storage Service (S3) for scalable, 99.999999999% durable storage.
*   **Modular Architecture**: Cleanly separated controllers, routes, and S3 configurations for maximum maintainability.
*   **Security Focused**: Implemented comprehensive `.gitignore` protection and environment-based configuration to secure sensitive AWS credentials.

---

## 🛠️ Technical Stack

*   **Frontend**: React 19, Tailwind CSS (v4), React Icons (Lucide/Heroicons).
*   **Backend**: Node.js, Express.
*   **Cloud Infrastructure**: Amazon Web Services (AWS S3).
*   **State & Feedback**: React Hooks, React Hot Toast.
*   **Styling**: Custom CSS Modules with Glassmorphic design tokens.

---

## 🔧 Installation & Setup

1.  **Clone the Repository**:
    ```bash
    git clone https://github.com/varun1976/CloudSync.git
    ```
2.  **Configure Environment**:
    Create a `.env` file in the `/backend` directory with your AWS credentials:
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
