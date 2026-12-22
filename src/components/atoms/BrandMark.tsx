import Box from '@mui/material/Box';
import type { SxProps, Theme } from '@mui/material/styles';
import { site } from '../../data/site';

interface BrandMarkProps {
  size?: number;
  alt?: string;
  sx?: SxProps<Theme>;
}

export default function BrandMark({ size = 40, alt = '', sx }: BrandMarkProps) {
  return (
    <Box
      component="img"
      src={site.logo}
      alt={alt}
      width={size}
      height={size}
      decoding="async"
      sx={{
        display: 'block',
        width: size,
        height: size,
        flexShrink: 0,
        borderRadius: '50%',
        objectFit: 'cover',
        ...sx,
      }}
    />
  );
}
