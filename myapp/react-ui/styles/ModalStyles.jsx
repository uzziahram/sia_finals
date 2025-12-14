import { StyleSheet } from 'react-native'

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

export default styles
