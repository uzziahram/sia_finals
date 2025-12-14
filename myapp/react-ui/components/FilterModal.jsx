
import { useEffect , useState} from "react";
import { Modal, View, Text, StyleSheet , Button, TextInput, Alert } from "react-native";
import { Picker } from '@react-native-picker/picker';

const FilterModal = ({ isOpen, onClose, selectDepartment }) => {
    const [departmentList, setDepartmentList] = useState([])
    const [department, setDepartment] = useState(0)

    const getDepartments =  async () => {
      const data =  await fetch('http://localhost:3000/api/departments')
      const departments = await data.json();
      setDepartmentList(departments)
    } 

    useEffect(() => {
      getDepartments();
    }, [])

    return (
        <Modal
            visible={isOpen}
            transparent={true}
            onRequestClose={onClose}
        >
           
            <View style={styles.overlay}>
                <View style={styles.modalBox}>
                  <View style={styles.pickerWrapper}>
                     <Picker
                        selectedValue={department}
                        onValueChange={(value)=>setDepartment(value)}
                        style={styles.picker}
                      >
                        <Picker.Item label="None" value={0}/>
                        {departmentList.map((dep) => (
                          <Picker.Item key={dep.id} label={dep.name} value={dep.id} />
                        ))}
                      </Picker>
                  </View>
                 
                  <View>
                    <Button 
                        title="Filter" 
                        style={styles.closeButton} 
                        onPress={() => {
                            selectDepartment(department);
                            onClose();
                        }}/>
                  </View>
                  
                </View>
            </View>
        </Modal>
    );
  }

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.5)",
    justifyContent: "center",
    alignItems: "center",
  },
  title:{
    fontSize: 15,
    fontWeight: 'bold',
    marginBottom: 10
  },
  modalBox: {
    width: "80%",
    padding: 20,
    backgroundColor: "#fff",
    elevation: 5,
  },
  modalText: {
    fontSize: 18,
    marginBottom: 20,
    textAlign: "center",
  },
  closeButton: {
    backgroundColor: "#007bff",
  },
  closeButtonText: {
    color: "#fff",
    textAlign: "center",
    fontWeight: "bold",
  },
   input: {
    borderWidth: 1,
    borderColor: '#ccc',
    padding: 10,
    marginBottom: 15,
    },
  pickerWrapper: {
    borderWidth: 1,
    borderColor: '#ccc',
    marginBottom: 15,
    backgroundColor: '#ccc'
  },
  picker: {
    borderRadius: 100,
    backgroundColor: "#ccc",
    height: 50,
    width: '100%',
  },
});


export default FilterModal
