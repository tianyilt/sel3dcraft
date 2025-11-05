# Sel3DCraft: Interactive Visual Prompts for User-Friendly Text-to-3D Generation

[![IEEE VIS 2025](https://img.shields.io/badge/IEEE%20VIS-2025-blue)](https://ieeevis.org/)
[![arXiv](https://img.shields.io/badge/arXiv-2508.00428-b31b1b.svg)](https://arxiv.org/abs/2508.00428)
[![Conference](https://img.shields.io/badge/TVCG-2026-green)](https://www.computer.org/csdl/journal/tg)
[![Demo](https://img.shields.io/badge/Demo-Live-green)](http://8.210.55.185:49263/)

**Authors:** Nan Xiang, [Tianyi Liang](https://tianyilt.github.io/), Haiwen Huang, Shiqi Jiang, Hao Huang, Yifei Huang, Liangyu Chen, Changbo Wang, [Chenhui Li](http://chenhui.li/)

**Publication:** IEEE Transactions on Visualization and Computer Graphics, 2026 (IEEE VIS'25)  
**Conference Ranking:** CCF A, JCR Q1

## Abstract

Text-to-3D (T23D) generation has transformed digital content creation, yet remains bottlenecked by blind trial-and-error prompting processes that yield unpredictable results. While visual prompt engineering has advanced in text-to-image domains, its application to 3D generation presents unique challenges requiring multi-view consistency evaluation and spatial understanding. We present Sel3DCraft, a visual prompt engineering system for T23D that transforms unstructured exploration into a guided visual process. Our approach introduces three key innovations: a dual-branch structure combining retrieval and generation for diverse candidate exploration; a multi-view hybrid scoring approach that leverages MLLMs with innovative high-level metrics to assess 3D models with human-expert consistency; and a prompt-driven visual analytics suite that enables intuitive defect identification and refinement. Extensive testing and user studies demonstrate that Sel3DCraft surpasses other T23D systems in supporting creativity for designers.

## Demo

🚀 **[Live Demo](http://8.210.55.185:49263/)**



## System Requirements

- **Node.js**: >= 16.x
- **npm**: >= 7.x (comes with Node.js)
- **Browser**: Modern web browser with WebGL support (Chrome, Firefox, Safari, or Edge)

## Installation

1. Clone the repository:
```bash
git clone https://github.com/tianyilt/sel3dcraft.git
cd sel3dcraft
```

2. Install dependencies:
```bash
npm install
```

## Usage

### Running the Development Server

Start the frontend application:
```bash
npm start
```

The application will automatically open in your browser at `http://localhost:6002`.

### Building for Production

To create a production build:
```bash
npm run build
```

The optimized build will be created in the `build/` directory.

## Project Structure

```
t23d-font/
├── src/
│   ├── App.tsx                    # Main application component
│   ├── modules/                   # Feature modules
│   │   ├── AttentionView/        # Attention visualization
│   │   ├── ImageBrowser/         # Image browsing interface
│   │   ├── LocalExploration/     # Local exploration view
│   │   ├── ParallelPanel/        # Parallel coordinates panel
│   │   ├── ParameterConfiguration/ # Parameter settings
│   │   ├── Reasons/              # Reasoning display
│   │   └── TextExploration/      # Text exploration interface
│   ├── models/                    # Data models and state management
│   ├── services/                  # API services
│   ├── assets/                    # Static assets (fonts, images, mock data)
│   └── utils.ts                   # Utility functions
├── public/                        # Public assets
└── build/                         # Production build output
```

## Backend

⚠️ **Note:** The backend service is currently not open source. The frontend is configured to connect to a pre-configured backend endpoint.

## Citation

If you find this work useful in your research, please consider citing:

```bibtex
@article{xiang2025sel3dcraft,
  title={Sel3DCraft: Interactive Visual Prompts for User-Friendly Text-to-3D Generation},
  author={Xiang, Nan and Liang, Tianyi and Huang, Haiwen and Jiang, Shiqi and Huang, Hao and Huang, Yifei and Chen, Liangyu and Wang, Changbo and Li, Chenhui},
  journal={arXiv preprint arXiv:2508.00428},
  year={2025}
}
```

## Paper

📄 **arXiv:** [https://arxiv.org/abs/2508.00428](https://arxiv.org/abs/2508.00428)

## License

This project is for research purposes. Please refer to the LICENSE file for details.

## Contact

For questions or collaboration opportunities, please contact the authors through the paper's corresponding author.

## Acknowledgments

We thank all reviewers and participants in our user studies for their valuable feedback and contributions to this research.

