import { Box, Button, Container, Typography } from '@mui/material';

const Footer = () => {
    return (
        <Box
        sx={{
            bgcolor: '#2B3445',
            py: 1.3,
            borderTopLeftRadius: 8,
            borderTopRightRadius: 8,
        }}>
            <Typography variant='h6'
                sx={{
                    display: 'flex',
                    justifyContent: 'center',
                    alignItems: 'center',
                    color: 'HighlightText',
                    fontSize: 18
                }}>
                Designed and developed by
                <Button variant='text'
                color='primary'
                sx={{mx: 0.5,
                fontSize: '18px',
                textTransform: 'capitalize',
                color: '#ff7790' 
                }}>
                    Jaber Elhassan
                </Button>
                &copy;2026
            </Typography>
        </Box>
    );
}

export default Footer;
