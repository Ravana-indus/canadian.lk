import { Link } from 'react-router-dom';
import MapleLeaf from './ui/MapleLeaf';

export default function Brand() {
  return (
    <Link className="brand" to="/" aria-label="Canadian.lk home">
      <MapleLeaf />
      <img width="42" height="42" src="/images/glass/mark.webp" alt="" />
      Canadian<span>.lk</span>
    </Link>
  );
}
