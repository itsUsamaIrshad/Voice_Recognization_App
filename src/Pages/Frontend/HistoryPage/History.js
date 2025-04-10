import React, { useState, useContext, useEffect } from 'react';
import { collection, getDocs, query, deleteDoc, doc } from 'firebase/firestore/lite';
import { Table, Thead, Tbody, Tr, Th, Td } from 'react-super-responsive-table';
import { AuthContext } from '../../../context/AuthContext';
import { firestore } from '../../../Config/firebase';
import 'react-super-responsive-table/dist/SuperResponsiveTableStyle.css';
import { Link } from 'react-router-dom';
import { BsFillMoonFill, BsFillSunFill, BsArrowLeft } from 'react-icons/bs';
import { AiFillDelete } from 'react-icons/ai';
import { motion } from 'framer-motion';
import './History.css'; // Custom CSS file

export default function History() {
  const { user, white, darkMode, lightMode } = useContext(AuthContext);
  const [documents, setDocuments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [deletingId, setDeletingId] = useState(null);

  const fetchDocuments = async () => {
    try {
      setLoading(true);
      const q = query(collection(firestore, "Text"));
      const querySnapshot = await getDocs(q);
      
      const docsArray = [];
      querySnapshot.forEach((doc) => {
        docsArray.push({ id: doc.id, ...doc.data() });
      });
      
      setDocuments(docsArray);
    } catch (error) {
      console.error("Error fetching documents:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    try {
      setDeletingId(id);
      await deleteDoc(doc(firestore, "Text", id));
      setDocuments(prev => prev.filter(doc => doc.id !== id));
    } catch (error) {
      console.error("Error deleting document:", error);
    } finally {
      setDeletingId(null);
    }
  };

  useEffect(() => {
    fetchDocuments();
  }, [user]);

  return (
    <div className={`history-container ${white ? 'dark-mode' : 'light-mode'}`}>
      <div className="container py-5">
        {/* Header */}
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="d-flex justify-content-between align-items-center mb-5"
        >
          <Link to="/" className="btn btn-outline-primary">
            <BsArrowLeft className="me-2" />
            Back to App
          </Link>
          <h1 className="history-title mb-0">
            Saved History
          </h1>
          <div className="theme-toggle">
            {white ? (
              <BsFillSunFill onClick={lightMode} className="theme-icon" />
            ) : (
              <BsFillMoonFill onClick={darkMode} className="theme-icon" />
            )}
          </div>
        </motion.div>

        {/* Content */}
        {loading ? (
          <div className="text-center py-5">
            <div className="spinner-border text-primary" role="status">
              <span className="visually-hidden">Loading...</span>
            </div>
            <p className="mt-3">Loading your history...</p>
          </div>
        ) : documents.length === 0 ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="empty-state text-center py-5"
          >
            <div className="card p-4 p-md-5">
              <h3 className="mb-4">No Saved Texts Yet</h3>
              <p className="mb-4">Your converted texts will appear here once you save them.</p>
              <Link to="/" className="btn btn-primary">
                Start Converting Speech to Text
              </Link>
            </div>
          </motion.div>
        ) : (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
          >
            <div className="table-responsive">
              <Table className="history-table">
                <Thead>
                  <Tr>
                    <Th>#</Th>
                    <Th>Date</Th>
                    <Th>Time</Th>
                    <Th>Text</Th>
                    <Th>Actions</Th>
                  </Tr>
                </Thead>
                <Tbody>
                  {documents.map((item, index) => (
                    <motion.tr
                      key={item.id}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: index * 0.05 }}
                      whileHover={{ backgroundColor: white ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.03)' }}
                    >
                      <Td>{index + 1}</Td>
                      <Td>{item.date}</Td>
                      <Td>{item.times}</Td>
                      <Td className="text-content">
                        <div className="text-truncate" title={item.text}>
                          {item.text}
                        </div>
                      </Td>
                      <Td>
                        <motion.button
                          onClick={() => handleDelete(item.id)}
                          disabled={deletingId === item.id}
                          whileHover={{ scale: 1.1 }}
                          whileTap={{ scale: 0.9 }}
                          className="delete-btn"
                        >
                          {deletingId === item.id ? (
                            <div className="spinner-border spinner-border-sm" role="status">
                              <span className="visually-hidden">Loading...</span>
                            </div>
                          ) : (
                            <AiFillDelete className="delete-icon" />
                          )}
                        </motion.button>
                      </Td>
                    </motion.tr>
                  ))}
                </Tbody>
              </Table>
            </div>
            <div className="text-end mt-4">
              <Link to="/" className="btn btn-link">
                + Save More Text
              </Link>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
}