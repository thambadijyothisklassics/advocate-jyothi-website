import { Link } from 'react-router-dom';
import { MapPin, ArrowRight } from 'lucide-react';

const CSS = String.raw`
.uncta,.uncta *{box-sizing:border-box}
.uncta{background:#0e786f;color:#fff}
.uncta__wrap{width:min(100% - 48px,1240px);margin:auto;padding:52px 0;display:flex;align-items:center;justify-content:space-between;gap:28px}
.uncta__info{display:flex;align-items:center;gap:21px}
.uncta__info>svg{width:42px;height:42px;flex-shrink:0}
.uncta__title{margin:0;font-size:clamp(21px,2.3vw,28px);font-weight:800;line-height:1.25;color:#fff}
.uncta__text{margin:8px 0 0;font-size:14px;color:#ffffffd9}
.uncta__button{display:inline-flex;align-items:center;justify-content:center;gap:9px;flex-shrink:0;padding:15px 24px;border-radius:8px;background:#fff;color:#0e786f;font-size:14px;font-weight:800;text-decoration:none;transition:transform .2s}
.uncta__button:hover{transform:translateY(-2px)}
.uncta__button svg{width:17px;height:17px}
@media(max-width:700px){.uncta__wrap{width:min(100% - 32px,1240px);padding:40px 0;flex-direction:column;align-items:flex-start}.uncta__button{width:100%}.uncta__info{gap:16px}}
@media(prefers-reduced-motion:reduce){.uncta__button{transition:none}}
`;
export default function ContactCTA() {
  return <section className="uncta" id="home-contact"><style>{CSS}</style><div className="uncta__wrap">
    <div className="uncta__info"><MapPin aria-hidden="true"/><div><h2 className="uncta__title">Contact Information</h2><p className="uncta__text">Tell us your location, budget and requirements.</p></div></div>
    <Link className="uncta__button" to="/contact">Send an inquiry <ArrowRight aria-hidden="true"/></Link>
  </div></section>;
}
