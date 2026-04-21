import { PageHeader } from '@/components/common/PageHeader';
import { useLocationTree } from '@/hooks/queries/useLocations';
import ChevronRightIcon from '@mui/icons-material/ChevronRight';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import {
  Box,
  Card,
  CardContent,
  CircularProgress,
  IconButton,
  List,
  ListItem,
  ListItemButton,
  ListItemText,
  Typography,
} from '@mui/material';
import { Fragment, useState } from 'react';
import { useTranslation } from 'react-i18next';

interface NodeProps {
  parentId: string | null;
  level: number;
}

const LocationTreeNode = ({ parentId, level }: NodeProps) => {
  const { data, isLoading } = useLocationTree(parentId);
  const [expanded, setExpanded] = useState<Record<string, boolean>>({});

  if (isLoading) return <CircularProgress size={16} sx={{ ml: 2 }} />;
  if (!data || data.length === 0) return null;

  return (
    <List dense disablePadding sx={{ pl: level * 2 }}>
      {data.map((loc) => {
        const isExpanded = expanded[loc.id] ?? false;
        const hasChildren = loc.level !== 'neighborhood' && loc.child_count > 0;
        return (
          <Fragment key={loc.id}>
            <ListItem disableGutters>
              <ListItemButton
                onClick={() =>
                  hasChildren ? setExpanded((e) => ({ ...e, [loc.id]: !e[loc.id] })) : null
                }
                sx={{ borderRadius: 1 }}
              >
                <IconButton size="small" sx={{ mr: 1 }} disabled={!hasChildren}>
                  {hasChildren && isExpanded ? <ExpandMoreIcon /> : <ChevronRightIcon />}
                </IconButton>
                <ListItemText primary={loc.name} secondary={loc.code} />
              </ListItemButton>
            </ListItem>
            {hasChildren && isExpanded ? (
              <LocationTreeNode parentId={loc.id} level={level + 1} />
            ) : null}
          </Fragment>
        );
      })}
    </List>
  );
};

const LocationsPage = () => {
  const { t } = useTranslation('modules');
  return (
    <>
      <PageHeader title={t('locations.title')} subtitle={t('locations.subtitle')} />
      <Card variant="outlined">
        <CardContent>
          <Typography variant="caption" color="text.secondary">
            {t('locations.levels.province')} › {t('locations.levels.district')} ›{' '}
            {t('locations.levels.neighborhood')}
          </Typography>
          <Box sx={{ mt: 1 }}>
            <LocationTreeNode parentId={null} level={0} />
          </Box>
        </CardContent>
      </Card>
    </>
  );
};

export default LocationsPage;
