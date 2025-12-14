
import { useEffect , useState} from "react";
import { Modal, View, Text, Button, TextInput, Alert } from "react-native";
import { Picker } from '@react-native-picker/picker';

import styles from '../styles/ModalStyles'

const AddEmployeeModal = ({ isOpen, onClose }) => {
    const [departmentList, setDepartmentList] = useState([])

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
    }, [])

    const submitCreateRequest = async () => {
      if (!name || !email || !department) {
        Alert.alert("Please fill all fields");
        return;
      }    
      
      const request = await fetch('http://localhost:3000/api/employees/create', {
        method: 'POST',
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

      Alert.alert("Employee added successfully");
      
     
      setName('');
      setEmail('');
      setDepartment(0);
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
              <Text style={styles.title}>Enter Employee Details</Text>
                <Text>Employee name: </Text>
                <TextInput
                  style={styles.input}
                  placeholder="Full Name"
                  value={name}
                  onChangeText={setName}
                  placeholderTextColor="black"
                />
                <Text>Employee Email: </Text>
                <TextInput
                  style={styles.input}
                  placeholder="Email"
                  value={email}
                  onChangeText={setEmail}
                  placeholderTextColor="black"
                />
                <Text>Department:</Text>
                <View style={styles.pickerWrapper}>
                  <Picker
                    selectedValue={department}
                    onValueChange={(value)=>setDepartment(value)}
                    style={styles.picker}
                  >
                  <Picker.Item label="Select Department" value={0}/>
                    {departmentList.map((dep) => (
                      <Picker.Item key={dep.id} label={dep.name} value={dep.id} />
                    ))}
                  </Picker>
                </View>
                  

                <View style={{ flexDirection:"row", justifyContent:'space-evenly' }}>
                  <Button title="Cancel" style={styles.closeButton} onPress={onClose} />
                  <Button title="Submit" style={styles.closeButton} onPress={submitCreateRequest}/>
                </View>
                    
              </View>
          </View>
      </Modal>
    );
  }

export default AddEmployeeModal
