import { useContext, useState } from 'react';
import { LanguageContext } from '@/context/LanguageContext';
import { AddIcon, AdminPanelSettingsIcon, DeleteIcon, EditIcon } from '@/components/icons';
import Typography from '@/components/common/Typography';
import Card from '@/components/common/Card';
import SearchInput from '@/components/common/SearchInput';
import Button from '@/components/common/Button';
import DataTable from '@/components/common/DataTable';
import ActionMenu from '@/components/common/ActionMenu';
import Modal from '@/components/common/Modal';
import ConfirmDialog from '@/components/common/ConfirmDialog';
import FormField from '@/components/common/FormField';
import TextInput from '@/components/common/TextInput';
import Select from '@/components/common/Select';
import { getInitials } from '@/utils/userUtils';
import { cn } from '@/lib/utils';

const emptyUser = { role: 'user', name: '', email: '', mobile: '' };

/** Round initials badge next to a user's name: tinted blue for admins, purple for users. */
const UserAvatar = ({ name, isAdmin }) => (
  <span
    className={cn(
      'flex size-8 shrink-0 items-center justify-center rounded-full',
      isAdmin ? 'bg-avatar-admin/15 text-avatar-admin' : 'bg-avatar-user/15 text-avatar-user',
    )}
  >
    <Typography variant="avatarInitials">{getInitials(name)}</Typography>
  </span>
);

// Sample users until the API provides them (`role` is a locale key: admin | user)
const sampleUsers = [
  { id: 1, role: 'user', name: 'Guido Paladino', email: 'Guido_Paladino@cargill.com', mobile: '+91 8986578909' },
  { id: 2, role: 'user', name: 'Veronica Cavalleri', email: 'Veronica_Cavalleri@cargill.com', mobile: '+91 8986578909' },
  { id: 3, role: 'admin', name: 'Roberto Joanne Yoshihiro', email: 'Roberto_Yoshihiro@cargill.com', mobile: '+91 8986578909' },
  { id: 4, role: 'user', name: 'Mariela Azara', email: 'Mariela_Azara@cargill.com', mobile: '+91 8986578909' },
  { id: 5, role: 'admin', name: 'Maximiliano Pace', email: 'Maximiliano_Pace@cargill.com', mobile: '+91 8986578909' },
  { id: 6, role: 'user', name: 'Lucia Fernandez', email: 'Lucia_Fernandez@cargill.com', mobile: '+91 8986578910' },
  { id: 7, role: 'user', name: 'Martin Gomez', email: 'Martin_Gomez@cargill.com', mobile: '+91 8986578911' },
  { id: 8, role: 'admin', name: 'Sofia Romero', email: 'Sofia_Romero@cargill.com', mobile: '+91 8986578912' },
  { id: 9, role: 'user', name: 'Diego Alvarez', email: 'Diego_Alvarez@cargill.com', mobile: '+91 8986578913' },
  { id: 10, role: 'user', name: 'Valentina Ruiz', email: 'Valentina_Ruiz@cargill.com', mobile: '+91 8986578914' },
  { id: 11, role: 'admin', name: 'Julio Rossie', email: 'Julio_Rossie@cargill.com', mobile: '+91 8986578915' },
  { id: 12, role: 'user', name: 'Camila Torres', email: 'Camila_Torres@cargill.com', mobile: '+91 8986578916' },
];

/** Admin > Access Control: searchable, paged list of users with Add User, and a row menu to edit (same popup) or delete (with confirmation). */
const AdminHome = () => {
  const { t } = useContext(LanguageContext);
  const [users, setUsers] = useState(sampleUsers);
  const [searchText, setSearchText] = useState('');
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(10);
  const [isUserModalOpen, setIsUserModalOpen] = useState(false);
  const [userForm, setUserForm] = useState(emptyUser);
  const [editingUserId, setEditingUserId] = useState(null);
  const [userToDelete, setUserToDelete] = useState(null);
  const isEditingUser = editingUserId !== null;

  const roleOptions = [
    { label: t('user'), value: 'user' },
    { label: t('admin'), value: 'admin' },
  ];
  const isUserFormComplete = userForm.name.trim() !== '' && userForm.email.trim() !== '';

  const normalizedSearch = searchText.trim().toLowerCase();
  const visibleUsers = users.filter((user) =>
    [user.name, user.email, user.mobile].some((text) => text.toLowerCase().includes(normalizedSearch)),
  );
  const usersOnPage = visibleUsers.slice((page - 1) * limit, page * limit);

  const handleSearchChange = (event) => {
    setSearchText(event.target.value);
    setPage(1);
  };

  const handleLimitChange = (size) => {
    setLimit(size);
    setPage(1);
  };

  const updateUserFormField = (field, value) => setUserForm((user) => ({ ...user, [field]: value }));

  const handleUserModalOpenChange = (isOpen) => {
    if (!isOpen) {
      setUserForm(emptyUser);
      setEditingUserId(null);
    }
    setIsUserModalOpen(isOpen);
  };

  // Opens the same popup as Add User, filled with this user's details
  const openEditUser = ({ id, role, name, email, mobile }) => {
    setUserForm({ role, name, email, mobile });
    setEditingUserId(id);
    setIsUserModalOpen(true);
  };

  // Add / edit / delete change the sample list for now; they will call the users API later
  const saveUser = () => {
    setUsers((currentUsers) =>
      isEditingUser
        ? currentUsers.map((user) => (user.id === editingUserId ? { ...user, ...userForm } : user))
        : [{ ...userForm, id: Date.now() }, ...currentUsers],
    );
    handleUserModalOpenChange(false);
  };

  const deleteUser = () => setUsers((currentUsers) => currentUsers.filter((user) => user.id !== userToDelete.id));

  const getUserActions = (user) => [
    { id: 'edit', label: t('edit'), icon: <EditIcon />, onClick: () => openEditUser(user) },
    { id: 'delete', label: t('delete'), icon: <DeleteIcon />, isDestructive: true, onClick: () => setUserToDelete(user) },
  ];

  const columns = [
    { key: 'role', header: t('userRole'), render: (user) => t(user.role) },
    {
      key: 'name',
      header: t('userName'),
      render: (user) => (
        <span className="flex items-center gap-2.5">
          <UserAvatar name={user.name} isAdmin={user.role === 'admin'} />
          {user.name}
        </span>
      ),
    },
    { key: 'email', header: t('userEmail') },
    { key: 'mobile', header: t('mobileNumber'), sortable: false },
    { key: 'actions', header: t('actions'), sortable: false, render: (user) => <ActionMenu items={getUserActions(user)} /> },
  ];

  return (
    <main className="flex flex-col gap-5">
      <header className="flex flex-col gap-2">
        <Typography variant="pageHeading">{t('admin')}</Typography>
        <Typography variant="ticketDescription">{t('userManagementControl')}</Typography>
      </header>

      <Card>
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className="flex size-7.5 shrink-0 items-center justify-center rounded-sm border border-border bg-icon-surface text-brand-dark [&>svg]:size-4.5">
              <AdminPanelSettingsIcon />
            </span>
            <Typography variant="sectionHeading" as="h2">
              {t('accessControl')}
            </Typography>
          </div>
          <div className="flex items-center gap-3.5">
            <SearchInput value={searchText} onChange={handleSearchChange} placeholder={t('search')} className="h-8.5" />
            <Button
              text={t('addUser')}
              icon={<AddIcon />}
              variant="outline"
              className="h-8.5"
              onClick={() => setIsUserModalOpen(true)}
            />
          </div>
        </div>

        <DataTable
          columns={columns}
          rows={usersOnPage}
          pagination={{
            page,
            limit,
            totalItems: visibleUsers.length,
            totalPages: Math.ceil(visibleUsers.length / limit),
            onPageChange: setPage,
            onLimitChange: handleLimitChange,
          }}
        />
      </Card>

      <Modal
        open={isUserModalOpen}
        onOpenChange={handleUserModalOpenChange}
        title={isEditingUser ? t('editUser') : t('addNewUser')}
        confirmLabel={isEditingUser ? t('save') : t('add')}
        onConfirm={saveUser}
        isConfirmDisabled={!isUserFormComplete}
      >
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <FormField label={t('userRole')}>
            <Select
              value={userForm.role}
              options={roleOptions}
              onChange={(role) => updateUserFormField('role', role ?? emptyUser.role)}
              className="h-8.5 w-full"
            />
          </FormField>
          <FormField label={t('userName')} isRequired>
            <TextInput
              value={userForm.name}
              onChange={(event) => updateUserFormField('name', event.target.value)}
              placeholder={t('userNamePlaceholder')}
              className="h-8.5 w-full"
            />
          </FormField>
          <FormField label={t('email')} isRequired>
            <TextInput
              type="email"
              value={userForm.email}
              onChange={(event) => updateUserFormField('email', event.target.value)}
              placeholder={t('emailPlaceholder')}
              className="h-8.5 w-full"
            />
          </FormField>
          <FormField label={t('mobileNumber')}>
            <TextInput
              type="tel"
              value={userForm.mobile}
              onChange={(event) => updateUserFormField('mobile', event.target.value)}
              placeholder={t('mobileNumberPlaceholder')}
              className="h-8.5 w-full"
            />
          </FormField>
        </div>
      </Modal>

      {userToDelete && (
        <ConfirmDialog
          title={t('deleteUser')}
          message={t('confirmDeleteSelectedUser')}
          onConfirm={deleteUser}
          onClose={() => setUserToDelete(null)}
        />
      )}
    </main>
  );
};

export default AdminHome;
