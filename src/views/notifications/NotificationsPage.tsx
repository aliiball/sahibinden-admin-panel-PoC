import { EmptyState } from '@/components/common/EmptyState';
import { LoadingSpinner } from '@/components/common/LoadingSpinner';
import { PageHeader } from '@/components/common/PageHeader';
import { useNotifications } from '@/hooks/queries/useNotifications';
import { formatRelative } from '@/utils/format';
import { Card, CardContent, List, ListItem, ListItemText, Typography } from '@mui/material';
import { useTranslation } from 'react-i18next';

const NotificationsPage = () => {
  const { t, i18n } = useTranslation(['navigation', 'common']);
  const { data, isLoading } = useNotifications();
  return (
    <>
      <PageHeader
        title={t('navigation:modules.notifications', {
          defaultValue: t('navigation:tabs.notifications'),
        })}
      />
      <Card variant="outlined">
        <CardContent sx={{ p: 0 }}>
          {isLoading ? (
            <LoadingSpinner />
          ) : !data?.items.length ? (
            <EmptyState title={t('common:labels.empty')} />
          ) : (
            <List>
              {data.items.map((n) => (
                <ListItem key={n.id} sx={{ opacity: n.is_read ? 0.6 : 1 }}>
                  <ListItemText
                    primary={n.title}
                    secondary={
                      <Typography component="span" variant="body2">
                        {n.body} · {formatRelative(n.created_at, i18n.language)}
                      </Typography>
                    }
                  />
                </ListItem>
              ))}
            </List>
          )}
        </CardContent>
      </Card>
    </>
  );
};

export default NotificationsPage;
