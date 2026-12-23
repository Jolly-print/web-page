import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { routeMeta, SITE_URL } from '../seo';

const setMeta = (selector, attr, value) => {
  const el = document.head.querySelector(selector);
  if (el) el.setAttribute(attr, value);
};

export const useRouteMeta = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    const meta = routeMeta(pathname);
    const url = SITE_URL + (meta.path === '/' ? '/' : meta.path);
    document.title = meta.title;
    setMeta('meta[name="description"]', 'content', meta.description);
    setMeta('meta[property="og:title"]', 'content', meta.title);
    setMeta('meta[property="og:description"]', 'content', meta.description);
    setMeta('meta[property="og:url"]', 'content', url);
    setMeta('link[rel="canonical"]', 'href', url);
    setMeta('meta[name="robots"]', 'content', meta.noindex ? 'noindex, follow' : 'index, follow');
  }, [pathname]);
};
