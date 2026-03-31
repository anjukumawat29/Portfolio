import { FaGithub, FaLinkedinIn, FaEnvelope } from 'react-icons/fa6';

export default function Footer() {
  return (
    <footer>
      <p>www.<span>anjukumawat</span>.dev</p>
      <p>Made with <span>♥</span> by Anju Kumawat</p>
      <div className="footer-social">
        <a href="https://linkedin.com/in/anju-kumawat-4a601427b" target="_blank" rel="noopener noreferrer"><FaLinkedinIn /></a>
        <a href="https://github.com/anjukumawat29" target="_blank" rel="noopener noreferrer"><FaGithub /></a>
        <a href="mailto:anjukumawat1004@gmail.com"><FaEnvelope /></a>
      </div>
    </footer>
  );
}
