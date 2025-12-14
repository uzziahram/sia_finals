
import { useEffect , useState} from "react";
import { Modal, View, Text, StyleSheet , Button, TextInput } from "react-native";
import { Picker } from '@react-native-picker/picker';
import { Alert } from "react-native";

import styles from "../styles/ModalStyles";

const EditEmployeeModal = ({ isOpen, onClose , employee}) => {
    const [departmentList, setDepartmentList] = useState([])
    
    const [employeeId , setEmployeeId] = useState(0)
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [department, setDepartment] = useState(0)

    const getDepartments =  async () => {
      const data =  await fetch('http://localhost:3000/api/departments')
      const departments = await data.json();
      setDepartmentList(departments)
    } 

    useEffect(() => {
        getDepartments();
        if(employee){
            setEmployeeId(employee.id)
            setName(employee.name)
            setEmail(employee.email)
            setDepartment(employee.department_id || 0); 
        }
    }, [employee]);

    const handleClose = () => {
        setName('');
        setEmail('');
        setDepartment(0);
        onClose();
    }

    const submitUpdateRequest = async () => {
        if(department=== null || department === 0 ){
            Alert.alert("Walay department")
            return
        }

        const request = await fetch(`http://localhost:3000/api/employees/${employeeId}/update`, {
            method: 'PUT',
            headers: {
            'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                name: name,
                email: email,
                department_id: department,
            }),
        });

        if(request.status === 400) {
            Alert.alert("User already exists. Please try again.")
        }
        Alert.alert("Employee Edited successfully");

        handleClose();
    }


    return (

        <Modal
            visible={isOpen}
            transparent={true}
            onRequestClose={onClose}
        >
           
            <View style={styles.overlay}>
                <View style={styles.modalBox}>
                   <Text style={styles.title}>Edit Employee Details</Text>
                   <Text>Employee name: </Text>
                   <TextInput
                        style={styles.input}
                        placeholder={name}
                        value={name}
                        onChangeText={setName}
                        placeholderTextColor="black"
                    />
                    <Text>Employee Email: </Text>
                    <TextInput
                        style={styles.input}
                        placeholder={email}
                        value={email}
                        onChangeText={setEmail}
                        placeholderTextColor="black"
                    />
                    <Text>Department</Text>
                    <View style={styles.pickerWrapper}>
                        <Picker
                            selectedValue={department}
                            onValueChange={(value)=>setDepartment(Number(value))}
                            style={styles.picker}
                        >
                            <Picker.Item label="Select Department" value={0}/>
                            {departmentList.map((dep) => (
                            <Picker.Item key={dep.id} label={dep.name} value={dep.id} />
                            ))}
                        </Picker>
                    </View>
                 

                    <View style={{ flexDirection:"row", justifyContent: 'space-between' }}>
                        <Button title="Cancel" style={styles.closeButton} onPress={onClose} />
                        <Button title="Update" style={styles.closeButton} onPress={submitUpdateRequest}/>
                    </View>
                  
                </View>
            </View>
        </Modal>
    );
}

export default EditEmployeeModal
