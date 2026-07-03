import { AddShoppingCartOutlined, Sync } from '@mui/icons-material';
import { Box, Button, Stack, Typography } from '@mui/material';

const ProductDetails = () => {
    return (
        <Box
            sx={{ display: 'flex',
                 alignItems: 'center',
                  gap: 2.5,
                flexDirection: {xs: 'column', sm: 'row'}
             }}>
            <Box 
            sx={{ display: 'flex'}}>
                <img width={300}  src="src\images\banner-25.jpg" alt="" />
            </Box>

            <Box
            sx={{ textAlign: {xs: 'center', sm: 'left'}}}>
                <Typography variant='h5'>
                    WOMEN'S FASHION
                </Typography>

                <Typography
                    variant='body1'
                    sx={{ my: 0.4, fontSize: '22px', color: 'crimson' }}

                >
                    $12.99
                </Typography>
                <Typography variant='body1'>
                    Lorem, ipsum dolor sit amet consectetur adipisicing elit.
                    Lorem ipsum dolor, sit amet consectetur adipisicing elit. Iusto debitis,
                    repellendus
                    </Typography>

                <Stack direction={'row'}
                    sx={{ gap: 1, my: 2,
                        justifyContent: {xs: 'center', sm: 'left'}
                     }}>
                    {["src/images/banner-17.jpg", "src/images/banner-15.jpg"].map((item) => {
                        return (
                            <img 
                            style={{ borderRadius: 3 }}
                             width={90} 
                             height={100} 
                             key={item} 
                             src={item} alt="" />
                        )
                    })}
                </Stack>

                <Button
                    variant='contained'
                    sx={{ textTransform: 'capitalize', 
                    mb: {xs: 1, sm: 0} }}>
                    <AddShoppingCartOutlined sx={{ mr: 1 }} fontSize="small" />
                    Buy now
                </Button>

            </Box>

        </Box>
    );
}

export default ProductDetails;
