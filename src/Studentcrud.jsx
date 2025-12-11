import React, { useState } from 'react'
import { Container, Box, Button, Input, Typography, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Stack } from '@mui/material';
import './Studentcrud.css'
import { computeHeadingLevel } from '@testing-library/dom';
import Tooltip from '@mui/material/Tooltip';


function Studentcrud() {

    const [eno, setEno] = useState('')
    const [name, setName] = useState('')
    const [sub1, setSub1] = useState('')
    const [sub2, setSub2] = useState('')
    const [sub3, setSub3] = useState('')
    const [list, setList] = useState([])
    const [editid, setEditid] = useState(null)

    //add record
    const handleAdd = () => {

        const obj = { eno, name, sub1, sub2, sub3 }
        console.log(obj);

        if (editid != null) {

            let copyData = [...list]
            copyData[editid] = obj
            setList(copyData)
            setEditid(null)

        } else {
            setList([...list, obj])
        }

        setEno('')
        setName('')
        setSub1('')
        setSub2('')
        setSub3('')
    }

    //delete record

    const deleteData = (index) => {
        let copyData = [...list]
        copyData.splice(index, 1)
        setList(copyData)
    }

    //update record

    const editData = (data, index) => {

        console.log(data);
        setEno(data.eno);
        setName(data.name);
        setSub1(data.sub1);
        setSub2(data.sub2);
        setSub3(data.sub3);
        setEditid(index);
    }

    return (
        <>
            <Box sx={{ px: { xs: 0, sm: 2, md: 5, lg: 20 } }}>
                <Container maxWidth="xl">
                    <Box sx={{ p: 4, border: '1px solid gray', mt: 5 }}>
                        <Box sx={{ display: 'flex', justifyContent: 'center' }}>
                            <Typography variant='h1' sx={{ fontSize: 25, fontWeight: 600, textDecoration: 'underline' }}>Student Result CRUD</Typography>
                        </Box>
                        <Box sx={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', my: 5 }}>
                            <Stack direction="row" sx={{ display: 'flex', flexWrap: 'wrap', gap: 2 }}>
                                <Box>
                                    <Tooltip title="Enter Your Roll No">
                                        <Input type="text" className='input-box' placeholder=' Roll no'
                                            value={eno}
                                            onChange={(e) => setEno(e.target.value)}
                                        />
                                    </Tooltip>
                                </Box>
                                <Box>
                                    <Tooltip title="Enter Your Name">
                                        <Input type="text" className='input-box' placeholder=' Name'
                                            value={name}
                                            onChange={(e) => setName(e.target.value)}
                                        />
                                    </Tooltip>
                                </Box>
                                <Box>
                                    <Tooltip title="Enter Your Sub1 Marks">
                                        <Input type="text" className='input-box' placeholder=' Sub1'
                                            value={sub1}
                                            onChange={(e) => setSub1(Number(e.target.value))}
                                        />
                                    </Tooltip>
                                </Box>
                                <Box>
                                    <Tooltip title="Enter Your Sub2 Marks">
                                        <Input type="text" className='input-box' placeholder=' Sub2'
                                            value={sub2}
                                            onChange={(e) => setSub2(Number(e.target.value))}
                                        />
                                    </Tooltip>
                                </Box>
                                <Box>
                                    <Tooltip title="Enter Your Sub3 Marks">
                                        <Input type="text" className='input-box' placeholder=' sub3'
                                            value={sub3}
                                            onChange={(e) => setSub3(Number(e.target.value))} />
                                    </Tooltip>
                                </Box>
                                <Box>
                                    <Button
                                        onClick={handleAdd}
                                        sx={{
                                            bgcolor: 'Green',
                                            color: 'white',
                                            fontWeight: 'bold',
                                            textTransform: 'capitalize',
                                            px: 4
                                        }}>
                                        {editid != null ? "Update" : "Add"}
                                    </Button>
                                </Box>
                            </Stack>
                        </Box>
                        <Box sx={{ display: 'flex', justifyContent: 'center' }}>
                            <TableContainer>
                                <Table sx={{ border: '2px solid lightgray', mt: 4 }} aria-label="simple table">
                                    <TableHead>
                                        <TableRow>
                                            <TableCell sx={{ fontWeight: 'bold', fontSize: 14 }}>Eno.</TableCell>
                                            <TableCell sx={{ fontWeight: 'bold', fontSize: 14 }}>Name</TableCell>
                                            <TableCell sx={{ fontWeight: 'bold', fontSize: 14 }}>Sub1</TableCell>
                                            <TableCell sx={{ fontWeight: 'bold', fontSize: 14 }}>Sub2</TableCell>
                                            <TableCell sx={{ fontWeight: 'bold', fontSize: 14 }}>Sub3</TableCell>
                                            <TableCell sx={{ fontWeight: 'bold', fontSize: 14 }}>Min</TableCell>
                                            <TableCell sx={{ fontWeight: 'bold', fontSize: 14 }}>Max</TableCell>
                                            <TableCell sx={{ fontWeight: 'bold', fontSize: 14 }}>Total</TableCell>
                                            <TableCell sx={{ fontWeight: 'bold', fontSize: 14 }}>Percent</TableCell>
                                            <TableCell sx={{ fontWeight: 'bold', fontSize: 14 }}>Update</TableCell>
                                            <TableCell sx={{ fontWeight: 'bold', fontSize: 14 }}>Delete</TableCell>
                                        </TableRow>
                                    </TableHead>
                                    <TableBody>
                                        {list.map((i, index) => (
                                            <TableRow>
                                                <TableCell component="th" scope="row"
                                                    sx={{ fontWeight: 'bold' }}
                                                >
                                                    {i.eno}
                                                </TableCell>
                                                <TableCell>{i.name}</TableCell>
                                                <TableCell>{i.sub1}</TableCell>
                                                <TableCell>{i.sub2}</TableCell>
                                                <TableCell>{i.sub3}</TableCell>
                                                <TableCell>
                                                    {(i.sub1 < i.sub2) && (i.sub1 < i.sub3) ? i.sub1 :
                                                        (i.sub2 < i.sub1) && (i.sub2 < i.sub3) ? i.sub2 :
                                                            i.sub3
                                                    }
                                                </TableCell>
                                                <TableCell>
                                                    {(i.sub1 > i.sub2) && (i.sub1 > i.sub3) ? i.sub1 :
                                                        (i.sub2 > i.sub1) && (i.sub2 > i.sub3) ? i.sub2 :
                                                            i.sub3
                                                    }
                                                </TableCell>
                                                <TableCell sx={{ color: 'green', fontWeight: 'bold' }}>{i.sub1 + i.sub2 + i.sub3}</TableCell>
                                                <TableCell sx={{ color: 'blue', fontWeight: 'bold' }}>{((i.sub1 + i.sub2 + i.sub3) / 3).toFixed(2)} %</TableCell>
                                                <TableCell>
                                                    <Button sx={{ bgcolor: '#357a38', color: 'white', p: 0, textTransform: 'capitalize' }}
                                                        onClick={() => editData(i, index)}
                                                    >Update</Button>
                                                </TableCell>
                                                <TableCell>
                                                    <Button sx={{ bgcolor: 'red', color: 'white', p: 0, textTransform: 'capitalize' }}
                                                        onClick={() => deleteData(index)}
                                                    >Delete</Button>
                                                </TableCell>
                                            </TableRow>
                                        ))}
                                    </TableBody>
                                </Table>
                            </TableContainer>
                        </Box>
                    </Box>
                </Container>
            </Box>
        </>
    )
}

export default Studentcrud
