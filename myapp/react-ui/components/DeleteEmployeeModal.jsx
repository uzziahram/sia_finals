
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
    const [departmentName, setDepartmentName] = useState('')
    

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
            setDepartmentName(employee.department_name); 
        }
    }, [employee]);

    const submitDeleteRequest = async () => {

        const request = await fetch(`http://localhost:3000/api/employees/${employeeId}/delete`, {
            method: 'DELETE'
        });

        Alert.alert("Employee deleted successfully");

        setName('');
        setEmail('');
        setDepartmentName('');
        onClose();
    }


    return (

        <Modal
            visible={isOpen}
            transparent={true}
            onRequestClose={onClose}
        >
           
            <View style={styles.overlay}>
                <View style={styles.modalBox}>
                    <Text style={styles.title}>Employee Info : Deletion</Text>
                    <Text>Name: {name} </Text>
                    <Text> Email: {email}</Text>
                    <Text>Department: {departmentName}</Text>

                    <View style={{ flexDirection:"row", justifyContent: 'space-between' }}>
                        <Button title="Cancel" style={styles.closeButton} onPress={onClose} />
                        <Button title="Delete" style={styles.closeButton} onPress={submitDeleteRequest}/>
                    </View>
                  
                </View>
            </View>
        </Modal>
    );
}

export default EditEmployeeModal
